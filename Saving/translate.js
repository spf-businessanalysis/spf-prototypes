/**
 * SPF Saving System — automatic screen translation
 * Adds a language selector to every prototype screen. Choosing a language
 * translates the page text automatically (Google Translate page widget) and
 * switches the page and its elements to the right direction (RTL / LTR).
 * The choice is remembered across screens. Arabic is the original language
 * and needs no translation service.
 */
(function () {
    'use strict';

    var LANGS = [
        { code: 'ar', name: 'العربية', dir: 'rtl' },
        { code: 'en', name: 'English', dir: 'ltr' },
        { code: 'hi', name: 'हिन्दी', dir: 'ltr' },
        { code: 'ur', name: 'اردو', dir: 'rtl' },
        { code: 'bn', name: 'বাংলা', dir: 'ltr' },
        { code: 'ml', name: 'മലയാളം', dir: 'ltr' },
        { code: 'tl', name: 'Tagalog', dir: 'ltr' }
    ];
    var STORE_KEY = 'spfSavingLang';
    var SOURCE = 'ar';

    function getSaved() {
        try { return localStorage.getItem(STORE_KEY) || SOURCE; } catch (e) { return SOURCE; }
    }
    function save(code) {
        try { localStorage.setItem(STORE_KEY, code); } catch (e) { /* storage unavailable */ }
    }
    function langInfo(code) {
        for (var i = 0; i < LANGS.length; i++) { if (LANGS[i].code === code) return LANGS[i]; }
        return LANGS[0];
    }

    /* ---------- page direction ---------- */
    function applyDirection(code) {
        var info = langInfo(code);
        var html = document.documentElement;
        html.setAttribute('dir', info.dir);
        html.setAttribute('lang', info.code);
        // Swap Bootstrap between its RTL and LTR builds so grid, spacing and components follow the direction
        var links = document.querySelectorAll('link[rel="stylesheet"][href*="bootstrap"]');
        for (var i = 0; i < links.length; i++) {
            var href = links[i].getAttribute('href');
            if (info.dir === 'ltr' && href.indexOf('bootstrap.rtl.min.css') !== -1) {
                links[i].setAttribute('href', href.replace('bootstrap.rtl.min.css', 'bootstrap.min.css'));
            } else if (info.dir === 'rtl' && /bootstrap\.min\.css/.test(href) && href.indexOf('.rtl.') === -1) {
                links[i].setAttribute('href', href.replace('bootstrap.min.css', 'bootstrap.rtl.min.css'));
            }
        }
    }

    /* ---------- styles: hide Google UI + LTR layout overrides ---------- */
    function injectStyles() {
        var css = [
            '.goog-te-banner-frame, .skiptranslate > iframe, #goog-gt-tt, .goog-te-balloon-frame, .VIpgJd-ZVi9od-ORHb-OEVmcd, .VIpgJd-ZVi9od-aZ2wEe-wOHMyf { display:none !important; }',
            'body { top:0 !important; }',
            '#spf_gt { display:none; }',
            'font[style*="vertical-align"] { vertical-align:baseline !important; }',
            '.spf-lang { display:inline-flex; align-items:center; gap:6px; margin-inline-end:12px; color:#fff; font-size:.9rem; }',
            '.spf-lang i { font-size:1.1rem; opacity:.9; }',
            '.spf-lang select { background:rgba(255,255,255,.12); color:#fff; border:1px solid rgba(255,255,255,.35); border-radius:8px; padding:3px 8px; font:inherit; cursor:pointer; }',
            '.spf-lang select option { color:#1b2430; }',
            '.spf-lang.floating { position:fixed; top:12px; inset-inline-start:12px; z-index:2000; background:#0f3d2a; padding:6px 10px; border-radius:10px; box-shadow:0 6px 16px rgba(0,0,0,.2); }',
            /* LTR overrides for the shared layout (styles.css is written for RTL) */
            'html[dir="ltr"] { direction:ltr; }',
            'html[dir="ltr"] .spf-sidebar { right:auto; left:0; border-left:0; border-right:1px solid var(--spf-border); box-shadow:2px 0 12px rgba(0,0,0,.04); }',
            'html[dir="ltr"] .spf-sidebar .sidebar-nav li a { border-right:0; border-left:3px solid transparent; }',
            'html[dir="ltr"] .spf-sidebar .sidebar-nav li a:hover, html[dir="ltr"] .spf-sidebar .sidebar-nav li a.active { border-left-color:var(--spf-green); }',
            'html[dir="ltr"] .spf-main { margin-right:0; margin-left:var(--sidebar-width); }',
            'html[dir="ltr"] .spf-main.no-sidebar { margin-left:0; }',
            'html[dir="ltr"] .notification-panel { left:auto; right:24px; }',
            'html[dir="ltr"] .spf-navbar .notification-bell .badge { right:auto; left:-6px; }',
            'html[dir="ltr"] .notification-panel .notif-item.unread { border-right:0; border-left:3px solid var(--spf-green); }',
            'html[dir="ltr"] .insight-card::before { right:auto; left:0; }',
            'html[dir="ltr"] .user-toggle .toggle-btn:not(:last-child) { border-left:0; border-right:1px solid var(--spf-green); }',
            'html[dir="ltr"] .timeline-item { padding-right:0; padding-left:30px; border-right:0; border-left:2px solid var(--spf-border); }',
            'html[dir="ltr"] .timeline-item::after { right:auto; left:-7px; }',
            'html[dir="ltr"] .timeline-item:last-child { border-left:none; }',
            'html[dir="ltr"] .inquiry-panel { border-right:1px solid var(--spf-border); border-left:5px solid var(--spf-gold); }',
            'html[dir="ltr"] .inquiry-item { padding-right:0; padding-left:25px; }',
            'html[dir="ltr"] .inquiry-item::before { right:auto; left:0; }',
            '@media (max-width:992px) { html[dir="ltr"] .spf-sidebar { transform:translateX(-100%); } html[dir="ltr"] .spf-sidebar.show { transform:translateX(0); } html[dir="ltr"] .spf-main { margin-left:0; } }'
        ].join('\n');
        var style = document.createElement('style');
        style.id = 'spf-translate-style';
        style.textContent = css;
        document.head.appendChild(style);
    }

    /* ---------- Google Translate widget ---------- */
    var widgetRequested = false;
    var pendingLang = null;

    function loadWidget() {
        if (widgetRequested) return;
        widgetRequested = true;
        var holder = document.createElement('div');
        holder.id = 'spf_gt';
        document.body.appendChild(holder);
        window.spfGoogleTranslateInit = function () {
            /* global google */
            new google.translate.TranslateElement({
                pageLanguage: SOURCE,
                includedLanguages: LANGS.map(function (l) { return l.code; }).filter(function (c) { return c !== SOURCE; }).join(','),
                autoDisplay: false
            }, 'spf_gt');
            if (pendingLang) selectInWidget(pendingLang, 0);
        };
        var s = document.createElement('script');
        s.src = 'https://translate.google.com/translate_a/element.js?cb=spfGoogleTranslateInit';
        s.async = true;
        s.onerror = function () { showNotice('تعذر تحميل خدمة الترجمة. تحقق من الاتصال بالإنترنت.'); };
        document.body.appendChild(s);
    }

    function selectInWidget(code, attempt) {
        var combo = document.querySelector('select.goog-te-combo');
        // Wait until Google has built its language list, otherwise the value does not stick
        var ready = combo && Array.prototype.some.call(combo.options, function (o) { return o.value === code; });
        if (!ready) {
            if (attempt < 60) setTimeout(function () { selectInWidget(code, attempt + 1); }, 200);
            else showNotice('تعذر تشغيل الترجمة الآلية حالياً.');
            return;
        }
        combo.value = code;
        combo.dispatchEvent(new Event('change', { bubbles: true }));
    }

    function translateTo(code) {
        pendingLang = code;
        loadWidget();
        if (window.google && window.google.translate) selectInWidget(code, 0);
    }

    function clearGoogleCookie() {
        var host = location.hostname;
        var expire = 'expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
        document.cookie = 'googtrans=; ' + expire;
        if (host) {
            document.cookie = 'googtrans=; ' + expire + '; domain=' + host;
            document.cookie = 'googtrans=; ' + expire + '; domain=.' + host;
        }
    }

    function showNotice(text) {
        var n = document.createElement('div');
        n.textContent = text;
        n.setAttribute('role', 'status');
        n.style.cssText = 'position:fixed;bottom:16px;inset-inline-start:16px;z-index:2001;background:#a3231f;color:#fff;padding:8px 14px;border-radius:8px;font-size:.9rem';
        document.body.appendChild(n);
        setTimeout(function () { n.remove(); }, 5000);
    }

    /* ---------- selector ---------- */
    function buildSelector(current) {
        var wrap = document.createElement('label');
        wrap.className = 'spf-lang notranslate';
        wrap.setAttribute('translate', 'no');
        wrap.title = 'Language / اللغة';
        var icon = document.createElement('i');
        icon.className = 'fas fa-language';
        icon.setAttribute('aria-hidden', 'true');
        var sel = document.createElement('select');
        sel.setAttribute('aria-label', 'اختيار اللغة — Select language');
        LANGS.forEach(function (l) {
            var o = document.createElement('option');
            o.value = l.code; o.textContent = l.name;
            if (l.code === current) o.selected = true;
            sel.appendChild(o);
        });
        sel.addEventListener('change', function () {
            var code = sel.value;
            save(code);
            if (code === SOURCE) {
                // Back to the original Arabic page: reload without translation
                clearGoogleCookie();
                location.reload();
                return;
            }
            applyDirection(code);
            translateTo(code);
        });
        wrap.appendChild(icon);
        wrap.appendChild(sel);

        var actions = document.querySelector('.spf-navbar .navbar-actions');
        if (actions) {
            actions.insertBefore(wrap, actions.firstChild);
        } else {
            wrap.classList.add('floating');
            document.body.appendChild(wrap);
        }
    }

    /* ---------- start ---------- */
    var saved = getSaved();
    applyDirection(saved); // set direction before first paint where possible

    function start() {
        injectStyles();
        buildSelector(saved);
        if (saved !== SOURCE) translateTo(saved);
    }
    if (document.readyState === 'loading') {
        // Run after common.js has built the navbar (its DOMContentLoaded handler is registered first)
        document.addEventListener('DOMContentLoaded', function () { setTimeout(start, 0); });
    } else {
        setTimeout(start, 0);
    }
})();
