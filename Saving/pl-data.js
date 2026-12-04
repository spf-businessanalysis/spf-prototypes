/**
 * SPF Saving System — pre-launch data review (sample data + shared state)
 * Goal: employers and workers confirm worker data, especially the basic wage,
 * before the system goes live, so contributions are not built on wrong wages.
 * State is kept in localStorage so actions on one screen appear on the others.
 */
(function () {
    'use strict';

    var KEY = 'spfPrelaunchState.v6';
    var EMPLOYER = { name: 'شركة النخبة للمقاولات', cr: '1187452', deadline: '01/07/2027' };
    var WORKER_ID = 'w1'; // the worker shown in the worker screens

    function seed() {
        return {
            workers: [
                { id: 'w1', name: 'راجيش كومار شارما', civil: '98451230', nat: 'هندي', join: '2019-03-01', contract: '2025-03-01', since: '2024-01-01', basic: 280, allow: 120, prevBasic: 280, emp: 'pending', wk: 'requested', phone: '9XXX 4521' },
                { id: 'w2', name: 'محمد عبدالرحيم إقبال', civil: '97320114', nat: 'باكستاني', join: '2017-08-15', contract: '2026-06-01', since: '2026-06-01', basic: 220, allow: 80, prevBasic: 300, emp: 'pending', wk: 'pending', phone: '9XXX 1180' },
                { id: 'w3', name: 'جوزيف ماثيو', civil: '96118803', nat: 'هندي', join: '2020-01-10', contract: '2026-01-01', since: '2026-01-01', basic: 450, allow: 150, prevBasic: 450, emp: 'confirmed', wk: 'confirmed', phone: '9XXX 7702' },
                { id: 'w4', name: 'أنور حسين', civil: '95501287', nat: 'بنغلاديشي', join: '2021-05-02', contract: '2025-05-02', since: '2021-05-02', basic: 150, allow: 60, prevBasic: 150, emp: 'confirmed', wk: 'pending', phone: '9XXX 3390' },
                { id: 'w5', name: 'ريكاردو سانتوس', civil: '94872210', nat: 'فلبيني', join: '2016-11-20', contract: '2024-11-20', since: '2023-04-01', basic: 520, allow: 180, prevBasic: 520, emp: 'edited', wk: 'pending', phone: '9XXX 6614', note: 'تصحيح تاريخ تقاضي الأجر' },
                { id: 'w6', name: 'سانجاي باتيل', civil: '93360041', nat: 'هندي', join: '2018-02-14', contract: '2026-02-14', since: '2026-10-01', basic: 260, allow: 90, prevBasic: 320, emp: 'pending', wk: 'pending', phone: '9XXX 2297' },
                { id: 'w7', name: 'كريشنا مينون', civil: '92815566', nat: 'هندي', join: '2015-06-01', contract: '2025-06-01', since: '2025-01-01', basic: 900, allow: 300, prevBasic: 900, emp: 'confirmed', wk: 'confirmed', phone: '9XXX 9045' },
                { id: 'w8', name: 'عبدالله نور الإسلام', civil: '91740098', nat: 'بنغلاديشي', join: '2022-09-12', contract: '2024-09-12', since: '2022-09-12', basic: 180, allow: 70, prevBasic: 180, emp: 'pending', wk: 'pending', phone: '9XXX 5530' },
                { id: 'w9', name: 'مارك أنتوني ريس', civil: '90266731', nat: 'فلبيني', join: '2019-12-01', contract: '2023-12-01', since: '2024-07-01', basic: 310, allow: 100, prevBasic: 310, emp: 'confirmed', wk: 'requested', phone: '9XXX 8126' },
                { id: 'w10', name: 'سليمان محمد خان', civil: '89914402', nat: 'باكستاني', join: '2020-07-19', contract: '2024-07-19', since: '2025-03-01', basic: 240, allow: 80, prevBasic: 240, emp: 'pending', wk: 'pending', phone: '9XXX 4078' }
            ],
            requests: [
                { no: 'PRV-2027-0142', workerId: 'w1', field: 'basic', curBasic: 280, curFrom: '2024-01-01', reqBasic: 320, from: '2026-09-01', reason: 'زيادة الأجر الأساسي في سبتمبر 2026 لم تُحدَّث في السجل.', date: '2027-03-04', status: 'new', attach: 'كشف_راتب_سبتمبر.pdf' },
                { no: 'PRV-2027-0137', workerId: 'w9', field: 'basic', curBasic: 310, curFrom: '2024-07-01', reqBasic: 310, from: '2024-01-01', reason: 'أتقاضى هذا الأجر منذ يناير 2024 وليس من يوليو 2024، وفق ملحق عقد العمل.', date: '2027-03-02', status: 'new', attach: 'ملحق_عقد_العمل.pdf' },
                { no: 'PRV-2027-0096', workerId: 'w1', field: 'basic', curBasic: 280, curFrom: '2024-01-01', reqBasic: 300, from: '2025-01-01', reason: 'كانت لي زيادة سنوية في يناير 2025.', date: '2027-02-18', status: 'rejected', reply: 'رفضت جهة العمل الطلب — السبب: زيادة يناير 2025 لم تُعتمد، والأجر الأساسي في عقد العمل 280.000 ر.ع.', replyDate: '24/02/2027', attach: '' },
                { no: 'PRV-2027-0118', workerId: 'w3', field: 'basic', curBasic: 420, curFrom: '2020-01-10', reqBasic: 450, from: '2026-01-01', reason: 'الأجر المسجل لا يشمل زيادة يناير 2026.', date: '2027-02-24', status: 'accepted', reply: 'قبلت جهة العمل الطلب، وحُدّث الأجر الأساسي إلى 450.000 ر.ع من 01/01/2026.', attach: 'خطاب_الزيادة.pdf' }
            ],
            history: {
                w1: [
                    { t: 'وصول البيانات من وزارة العمل: الأجر الأساسي 280.000 ر.ع منذ 01/01/2024', d: '15/01/2027', by: 'وزارة العمل' },
                    { t: 'طلب مراجعة من العامل: الأجر الأساسي 320.000 ر.ع من 01/09/2026', d: '04/03/2027', by: 'العامل' }
                ]
            }
        };
    }

    function load() {
        try {
            var raw = localStorage.getItem(KEY);
            if (raw) return JSON.parse(raw);
        } catch (e) { /* storage unavailable */ }
        return seed();
    }
    var state = load();
    function save() {
        try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* storage unavailable */ }
    }

    function fmtDate(iso) {
        if (!iso) return '—';
        if (iso.indexOf('/') !== -1) return iso;
        var p = iso.split('-');
        return p[2] + '/' + p[1] + '/' + p[0];
    }
    function money(v) {
        return Number(v).toLocaleString('en-US', { minimumFractionDigits: 3, maximumFractionDigits: 3 });
    }
    function today() {
        var d = new Date();
        return ('0' + d.getDate()).slice(-2) + '/' + ('0' + (d.getMonth() + 1)).slice(-2) + '/' + d.getFullYear();
    }
    function worker(id) {
        for (var i = 0; i < state.workers.length; i++) if (state.workers[i].id === id) return state.workers[i];
        return null;
    }
    function addHistory(id, text, by) {
        state.history[id] = state.history[id] || [];
        state.history[id].push({ t: text, d: today(), by: by });
    }
    function reduced(w) { return w.prevBasic > w.basic; }

    /* Only the basic wage and the date it has been paid since are reviewed before launch */
    var FIELD_NAMES = { basic: 'الأجر الأساسي وتاريخ تقاضيه' };
    function wageText(b, from) { return money(b) + ' ر.ع من ' + fmtDate(from); }

    var EMP_STATUS = {
        pending: ['بانتظار مراجعة جهة العمل', 'pending'],
        confirmed: ['أكدته جهة العمل', 'success'],
        awaiting: ['بانتظار تعديل عقد العمل', 'warning'],
        edited: ['صحّحته جهة العمل', 'info'],
        synced: ['حُدّث من عقد العمل', 'info'],
        proposed: ['بانتظار رد العامل على قيمة مقترحة', 'warning']
    };
    var WK_STATUS = {
        pending: ['بانتظار تأكيد العامل', 'pending'],
        confirmed: ['أكده العامل', 'success'],
        requested: ['طلب العامل مراجعته', 'warning']
    };
    var REQ_STATUS = {
        new: ['بانتظار رد جهة العمل', 'pending'],
        accepted: ['قبلته جهة العمل', 'success'],
        amended: ['اقترحت جهة العمل قيمة أخرى', 'warning'],
        agreed: ['وافق العامل على القيمة المقترحة', 'info'],
        declined: ['لم يوافق العامل على القيمة المقترحة', 'danger'],
        rejected: ['رفضته جهة العمل', 'danger']
    };
    function badge(map, key) {
        var s = map[key] || ['—', 'info'];
        return '<span class="badge-status ' + s[1] + '">' + s[0] + '</span>';
    }

    function stats() {
        var s = { total: state.workers.length, empPending: 0, empDone: 0, edited: 0, awaiting: 0, reduced: 0, wkConfirmed: 0, openReq: 0 };
        state.workers.forEach(function (w) {
            if (w.emp === 'pending') s.empPending++; else s.empDone++;
            if (w.emp === 'edited' || w.emp === 'synced') s.edited++;
            if (w.emp === 'awaiting') s.awaiting++;
            if (reduced(w)) s.reduced++;
            if (w.wk === 'confirmed') s.wkConfirmed++;
        });
        state.requests.forEach(function (r) { if (r.status === 'new' || r.status === 'agreed') s.openReq++; });
        s.pct = Math.round(s.empDone / s.total * 100);
        return s;
    }

    window.PL = {
        EMPLOYER: EMPLOYER, WORKER_ID: WORKER_ID, FIELD_NAMES: FIELD_NAMES,
        EMP_STATUS: EMP_STATUS, WK_STATUS: WK_STATUS, REQ_STATUS: REQ_STATUS,
        get state() { return state; },
        save: save, worker: worker, addHistory: addHistory, reduced: reduced,
        fmtDate: fmtDate, money: money, wageText: wageText, today: today, badge: badge, stats: stats,
        reset: function () { state = seed(); save(); location.reload(); },
        /* Show the page only for its party; otherwise point to the right screen */
        guard: function (role, otherHref, otherLabel) {
            function apply(current) {
                var content = document.getElementById('plContent');
                var notice = document.getElementById('plRoleNotice');
                if (!content) return;
                if (!notice) {
                    notice = document.createElement('div');
                    notice.id = 'plRoleNotice';
                    notice.className = 'spf-card';
                    content.parentNode.insertBefore(notice, content);
                }
                var ok = current === role;
                content.classList.toggle('d-none', !ok);
                notice.classList.toggle('d-none', ok);
                notice.innerHTML = '<div class="card-body text-center py-5"><div class="text-spf mb-3" style="font-size:2.5rem"><i class="fas fa-user-lock"></i></div>' +
                    '<h5 class="fw-800 mb-2">هذه الشاشة مخصصة ' + (role === 'employer' ? 'لجهة العمل' : 'للعامل') + '</h5>' +
                    '<p class="text-muted mb-4">بدّل الدور من أعلى الصفحة، أو انتقل إلى الشاشة المقابلة.</p>' +
                    '<a href="' + otherHref + '" class="btn btn-spf px-4">' + otherLabel + '</a></div>';
            }
            document.addEventListener('DOMContentLoaded', function () {
                apply(localStorage.getItem('spf-user-role') || 'saver');
            });
            document.addEventListener('spfRoleChanged', function (e) { apply(e.detail.role); });
        }
    };
})();
