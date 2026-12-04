/**
 * SPF Saving System Mockup - Shared Logic
 */

document.addEventListener('DOMContentLoaded', function () {
    // 1. Initialize Layout (Navbar & Sidebar)
    initLayout();

    // 2. Initialize User Type Toggle
    initUserToggle();

    // 3. Initialize Notification Listener
    initNotifications();

    // 4. Highlight Active Sidebar Link
    highlightActiveLink();
});

function initLayout() {
    const navbarHTML = `
    <nav class="spf-navbar">
        <a href="index.html" class="navbar-brand">
            <div class="logo-placeholder"><i class="fas fa-shield-alt"></i></div>
            <div class="d-none d-md-block">صندوق الحماية الاجتماعية</div>
        </a>
        
        <div class="navbar-title d-none d-lg-block" id="pageTitle">
            <!-- Page Title Injected Here -->
        </div>

        <div class="navbar-actions">
            <div class="user-toggle me-3" id="globalUserToggle">
                <button class="toggle-btn active" data-role="saver">المدخر</button>
                <button class="toggle-btn" data-role="employer">صاحب العمل</button>
                <button class="toggle-btn" data-role="staff">موظف الصندوق</button>
            </div>

            <div class="notification-bell" id="notifBell">
                <i class="far fa-bell"></i>
                <span class="badge rounded-pill bg-danger">5</span>
                
                <div class="notification-panel" id="notifPanel">
                    <div class="panel-header">
                        <span>التنبيهات</span>
                        <a href="#" class="text-spf-dark text-decoration-none small">تحديد الكل كمقروء</a>
                    </div>
                    <div class="panel-body">
                        <div class="notif-item unread">
                            <div class="notif-title">تم إيداع مبلغ 100 ر.ع في حسابك</div>
                            <div class="notif-time">منذ 10 دقائق</div>
                        </div>
                        <div class="notif-item unread">
                            <div class="notif-title">تمت الموافقة على طلب صرف فائض الاشتراكات</div>
                            <div class="notif-time">منذ ساعتين</div>
                        </div>
                        <div class="notif-item unread">
                            <div class="notif-title">نسبة العائد السنوي لعام 2025 قيد المراجعة</div>
                            <div class="notif-time">منذ يوم واحد</div>
                        </div>
                        <div class="notif-item unread">
                            <div class="notif-title">يرجى مراجعة البريد الإلكتروني ورقم الهاتف والتحقق منهما</div>
                            <div class="notif-time">إجراء مطلوب</div>
                        </div>
                        <div class="notif-item unread">
                            <div class="notif-title">طلب الصرف DSB-2026-00397 موقوف بانتظار التسوية</div>
                            <div class="notif-time">منذ 3 ساعات</div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="user-badge ms-2">
                <span>أحمد البوسعيدي</span>
                <div class="user-avatar">أ</div>
            </div>
            
            <a href="index.html" class="nav-link">
                <i class="fas fa-home"></i>
            </a>
        </div>
    </nav>`;

    const sidebarHTML = `
    <aside class="spf-sidebar" id="mainSidebar">
        <div class="sidebar-header">القائمة الرئيسية</div>
        <ul class="sidebar-nav">
            <li id="li-external-home" style="display:none"><a href="30-external-dashboard.html" id="link-30"><i class="fas fa-shield-halved"></i> الخدمات الخارجية المحددة</a></li>
            <li class="nav-saver nav-employer nav-staff"><a href="index.html" id="link-index"><i class="fas fa-home"></i> الصفحة الرئيسية</a></li>
            <li class="nav-saver nav-employer nav-staff"><a href="01-dashboard.html" id="link-01"><i class="fas fa-th-large"></i> لوحة التحكم</a></li>
            <li class="nav-saver"><a href="02-registration.html" id="link-02"><i class="fas fa-user-plus"></i> التسجيل في النظام</a></li>
            <li class="nav-employer nav-staff"><a href="03-registered-workers.html" id="link-03"><i class="fas fa-users"></i> العمال المسجلين</a></li>
            <li class="nav-saver nav-employer nav-staff"><a href="04-account-details.html" id="link-04"><i class="fas fa-info-circle"></i> تفاصيل الحساب</a></li>
            <li class="nav-staff"><a href="18-delegations-admin.html" id="link-18"><i class="fas fa-user-shield"></i> الوكالات</a></li>
            <li class="nav-employer"><a href="23-wage-objection-employer.html" id="link-23"><i class="fas fa-scale-balanced"></i> تظلمات الأجر</a></li>
            <li class="nav-staff"><a href="24-wage-objection-staff.html" id="link-24"><i class="fas fa-scale-balanced"></i> تظلمات الأجر</a></li>
            <li class="nav-employer"><a href="19-eos-settlement.html" id="link-19"><i class="fas fa-award"></i> تسوية نهاية الخدمة</a></li>
            <li class="nav-staff"><a href="21-eos-monitoring.html" id="link-21"><i class="fas fa-award"></i> تسويات نهاية الخدمة</a></li>
            <li class="nav-employer nav-staff"><a href="25-invoice-simulation.html" id="link-25"><i class="fas fa-file-invoice-dollar"></i> محاكاة الفواتير والتسوية</a></li>
            <li class="nav-saver nav-employer"><a href="05-deposit.html" id="link-05"><i class="fas fa-hand-holding-usd"></i> الإيداع الإلكتروني</a></li>
            <li class="nav-saver"><a href="06-obligations.html" id="link-06"><i class="fas fa-file-invoice-dollar"></i> سداد الالتزامات</a></li>
            <li class="nav-saver nav-employer" id="li-14-saver"><a href="14-transaction-history.html" id="link-14"><i class="fas fa-history"></i> سجل المعاملات</a></li>
            <!-- مخفي مؤقتاً: شاشة الادخار الإلزامي -->
            <li class="nav-saver"><a href="20-eos-acknowledgment.html" id="link-20"><i class="fas fa-award"></i> تسوية نهاية الخدمة</a></li>
            <li class="nav-saver"><a href="22-wage-objection.html" id="link-22"><i class="fas fa-scale-balanced"></i> التظلم على الأجر</a></li>
            <li class="nav-saver"><a href="16-delegation.html" id="link-16"><i class="fas fa-user-shield"></i> الوكالات</a></li>
            <li class="nav-saver"><a href="17-international-transfer.html" id="link-17"><i class="fas fa-globe"></i> بيانات التحويل الدولي</a></li>
            <li class="nav-saver"><a href="08-disbursement_v2.html" id="link-08"><i class="fas fa-money-check-alt"></i> طلبات الصرف (المدخر)</a></li>
            <li class="nav-saver"><a href="13-exit-system.html" id="link-13"><i class="fas fa-circle-pause"></i> الخروج من الادخار الاختياري</a></li>
            <li class="nav-staff"><a href="10-disbursement-processing.html" id="link-10"><i class="fas fa-tasks"></i> معالجة طلبات الصرف</a></li>
            <li class="nav-staff"><a href="26-request-details.html" id="link-26"><i class="fas fa-file-circle-check"></i> تفاصيل طلب الصرف</a></li>

            <li class="nav-staff sidebar-category-header mt-3">موظفي الاستثمار</li>
            <li class="nav-staff"><a href="07-investment-return.html" id="link-07"><i class="fas fa-chart-line"></i> عائد الاستثمار</a></li>
            <li class="nav-staff"><a href="27-roi-simulation.html" id="link-27"><i class="fas fa-calculator"></i> محاكاة احتساب العائد</a></li>
            <li class="nav-staff"><a href="12-surplus-transfers.html" id="link-12"><i class="fas fa-exchange-alt"></i> الإيداعات المباشرة</a></li>
            <li class="d-none"><a href="11-optional-saving-inquiries.html" id="link-11"><i class="fas fa-circle-question"></i> استفسارات نظام الادخار</a></li>
            <li class="nav-staff sidebar-category-header mt-3">المتابعة والرقابة</li>
            <li class="nav-saver nav-employer nav-staff"><a href="28-complaints.html" id="link-28"><i class="fas fa-comments"></i> الطلبات والشكاوى</a></li>
            <li class="nav-staff"><a href="14-transaction-history.html" id="link-14-staff"><i class="fas fa-history"></i> سجل العمليات</a></li>
            <li class="nav-staff"><a href="15-reports.html" id="link-15"><i class="fas fa-chart-pie"></i> التقارير والتحليل</a></li>
        </ul>
    </aside>`;

    const isPre = isPrelaunch();
    const finalNavbar = isPre ? prelaunchNavbar(navbarHTML) : navbarHTML;
    const finalSidebar = isPre ? PRELAUNCH_SIDEBAR : sidebarHTML;

    // Insert navbar and sidebar if placeholders exist
    const navbarPlaceholder = document.getElementById('navbarPlaceholder');
    const sidebarPlaceholder = document.getElementById('sidebarPlaceholder');

    if (navbarPlaceholder) navbarPlaceholder.innerHTML = finalNavbar;
    if (sidebarPlaceholder) sidebarPlaceholder.innerHTML = finalSidebar;

    // Set page title from document title if header exists
    const pageTitleElem = document.getElementById('pageTitle');
    if (pageTitleElem) {
        pageTitleElem.innerText = document.title.split('-')[0].trim();
    }
}

function initUserToggle() {
    const toggleButtons = document.querySelectorAll('#globalUserToggle .toggle-btn');
    let savedRole = localStorage.getItem('spf-user-role') || 'saver';
    if (isPrelaunch() && savedRole === 'staff') { savedRole = 'employer'; localStorage.setItem('spf-user-role', savedRole); }

    // Apply active class to the button matching saved role
    toggleButtons.forEach(btn => {
        if (btn.getAttribute('data-role') === savedRole) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }

        btn.addEventListener('click', function () {
            const role = this.getAttribute('data-role');
            localStorage.setItem('spf-user-role', role);

            // Highlight active button
            toggleButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');

            // Refresh UI or trigger callback
            applyRoleVisibility(role);

            // Broadcast event for page-specific logic
            const event = new CustomEvent('spfRoleChanged', { detail: { role: role } });
            document.dispatchEvent(event);
        });
    });

    // Initial application of visibility rules
    applyRoleVisibility(savedRole);
}

function applyRoleVisibility(role) {
    document.body.setAttribute('data-user-role', role);

    // Sidebar visibility
    const sidebar = document.getElementById('mainSidebar');
    if (sidebar) {
        sidebar.querySelectorAll('.sidebar-nav li').forEach(li => {
            if (li.classList.contains('nav-' + role)) {
                li.style.display = 'block';
            } else {
                li.style.display = 'none';
            }
        });

        // Handle specific case for link-14
        const li14Saver = document.getElementById('li-14-saver');
        if (li14Saver) {
            li14Saver.style.display = (role === 'saver' || role === 'employer') ? 'block' : 'none';
        }
    }

    // Role-specific sections in pages
    document.querySelectorAll('.role-section').forEach(section => {
        if (section.classList.contains('role-' + role)) {
            section.classList.remove('d-none');
        } else {
            section.classList.add('d-none');
        }
    });

    // Update role badges
    document.querySelectorAll('.current-role-badge').forEach(badge => {
        if (role === 'saver') {
            badge.className = 'current-role-badge badge user-type-badge saver';
            badge.innerText = isPrelaunch() ? 'العامل' : 'المدخر';
        } else if (role === 'employer') {
            badge.className = 'current-role-badge badge user-type-badge employer';
            badge.innerText = 'صاحب العمل';
        } else {
            badge.className = 'current-role-badge badge user-type-badge staff';
            badge.innerText = 'موظف الصندوق';
        }
    });

    if (isPrelaunch()) {
        const who = PRELAUNCH_USERS[role] || PRELAUNCH_USERS.employer;
        document.querySelectorAll('.user-badge span').forEach(el => { el.textContent = who.name; });
        document.querySelectorAll('.user-avatar').forEach(el => { el.textContent = who.initial; });
        return;
    }

    applyExternalSessionRestrictions();
}

/* ---------- Pre-launch data review module ---------- */
function isPrelaunch() {
    return document.body && document.body.getAttribute('data-module') === 'prelaunch';
}

const PRELAUNCH_USERS = {
    employer: { name: 'شركة النخبة للمقاولات', initial: 'ن' },
    saver: { name: 'راجيش كومار شارما', initial: 'ر' }
};

const PRELAUNCH_SIDEBAR = `
    <aside class="spf-sidebar" id="mainSidebar">
        <div class="sidebar-header">مراجعة البيانات قبل الإطلاق</div>
        <ul class="sidebar-nav">
            <li class="nav-saver nav-employer"><a href="index.html" id="link-index"><i class="fas fa-home"></i> الصفحة الرئيسية</a></li>
            <li class="nav-employer"><a href="pl-01-dashboard.html" id="link-pl01"><i class="fas fa-th-large"></i> لوحة المراجعة</a></li>
            <li class="nav-employer"><a href="pl-02-employer-workers.html" id="link-pl02"><i class="fas fa-users"></i> بيانات العمال وتأكيدها</a></li>
            <li class="nav-employer"><a href="pl-03-employer-requests.html" id="link-pl03"><i class="fas fa-inbox"></i> طلبات المراجعة من العمال</a></li>
            <li class="nav-saver"><a href="pl-04-worker-profile.html" id="link-pl04"><i class="fas fa-file-contract"></i> بيانات عقد العمل</a></li>
            <li class="nav-saver"><a href="pl-05-worker-requests.html" id="link-pl05"><i class="fas fa-list-check"></i> طلباتي لجهة العمل</a></li>
        </ul>
    </aside>`;

function prelaunchNavbar(html) {
    // Two parties only in this phase: the worker and the employer
    html = html.replace('data-role="saver">المدخر</button>', 'data-role="saver">العامل</button>')
               .replace('<button class="toggle-btn" data-role="staff">موظف الصندوق</button>', '');
    const notes = [
        ['يرجى مراجعة بيانات العمال وتأكيد صحتها قبل إطلاق النظام', 'إجراء مطلوب'],
        ['وصل طلب مراجعة جديد من العامل راجيش كومار شارما', 'منذ ساعة'],
        ['عدّلت جهة العمل أجرك الأساسي — يرجى المراجعة والتأكيد', 'منذ يومين'],
        ['تأكد من صحة رقم هاتفك المسجل لدى الأحوال المدنية', 'تذكير']
    ].map(n => `<div class="notif-item unread"><div class="notif-title">${n[0]}</div><div class="notif-time">${n[1]}</div></div>`).join('');
    const start = html.indexOf('<div class="panel-body">');
    const end = html.indexOf('<div class="user-badge');
    if (start !== -1 && end !== -1) {
        html = html.slice(0, start) + `<div class="panel-body">${notes}</div>
                </div>
            </div>

            ` + html.slice(end);
    }
    html = html.replace('<span class="badge rounded-pill bg-danger">5</span>', '<span class="badge rounded-pill bg-danger">4</span>');
    return html;
}

function applyExternalSessionRestrictions() {
    if (sessionStorage.getItem('spf-external-session') !== 'active') return;

    document.body.setAttribute('data-user-role', 'saver');
    const toggle = document.getElementById('globalUserToggle');
    if (toggle) toggle.style.display = 'none';

    const sidebar = document.getElementById('mainSidebar');
    if (sidebar) {
        sidebar.querySelectorAll('.sidebar-nav li').forEach(li => { li.style.display = 'none'; });
        ['li-external-home', 'link-14', 'link-17', 'link-08'].forEach(id => {
            const item = document.getElementById(id);
            const li = item && (item.tagName === 'LI' ? item : item.closest('li'));
            if (li) li.style.display = 'block';
        });
    }

    document.querySelectorAll('.user-badge span').forEach(el => { el.textContent = 'راجيش كومار شارما'; });
    document.querySelectorAll('.user-avatar').forEach(el => { el.textContent = 'ر'; });
    document.querySelectorAll('.spf-navbar .navbar-brand, .spf-navbar > .navbar-actions > .nav-link').forEach(link => {
        link.setAttribute('href', '30-external-dashboard.html');
    });
    document.querySelectorAll('a[href="01-dashboard.html"], a[href="index.html"]').forEach(link => {
        link.setAttribute('href', '30-external-dashboard.html');
    });
}

function initNotifications() {
    const notifBell = document.getElementById('notifBell');
    const notifPanel = document.getElementById('notifPanel');

    if (notifBell && notifPanel) {
        notifBell.addEventListener('click', (e) => {
            e.stopPropagation();
            notifPanel.classList.toggle('show');
        });

        document.addEventListener('click', () => {
            notifPanel.classList.remove('show');
        });

        notifPanel.addEventListener('click', (e) => {
            e.stopPropagation();
        });
    }
}

function highlightActiveLink() {
    const currentPath = window.location.pathname.split('/').pop();
    const activeLink = document.querySelector(`.sidebar-nav a[href="${currentPath}"]`) ||
        document.querySelector(`.sidebar-nav a[href^="${currentPath}?"]`);
    if (activeLink) {
        activeLink.classList.add('active');
    }
}

// Global UI Helpers
window.spf = {
    truncate3: function (value) {
        const number = Number(value);
        if (!Number.isFinite(number)) return 0;
        return Math.trunc(number * 1000) / 1000;
    },

    formatOMR: function (value, withCurrency) {
        const formatted = this.truncate3(value).toLocaleString('en-US', {
            minimumFractionDigits: 3,
            maximumFractionDigits: 3
        });
        return withCurrency === false ? formatted : formatted + ' ر.ع';
    },

    showSuccess: function (message) {
        const modalId = 'successModal' + Date.now();
        const modalHTML = `
        <div class="modal fade" id="${modalId}" tabindex="-1">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content">
                    <div class="modal-body text-center py-5">
                        <div class="mb-3 text-spf" style="font-size: 3rem;">
                            <i class="fas fa-check-circle"></i>
                        </div>
                        <h5 class="fw-800 mb-2">تمت العملية بنجاح</h5>
                        <p class="text-muted mb-4">${message}</p>
                        <button type="button" class="btn btn-spf px-5" data-bs-dismiss="modal">موافق</button>
                    </div>
                </div>
            </div>
        </div>`;
        document.body.insertAdjacentHTML('beforeend', modalHTML);
        const modal = new bootstrap.Modal(document.getElementById(modalId));
        modal.show();
    },

    showError: function (message) {
        const modalId = 'errorModal' + Date.now();
        const modalHTML = `
        <div class="modal fade" id="${modalId}" tabindex="-1">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content border-danger">
                    <div class="modal-body text-center py-5">
                        <div class="mb-3 text-danger" style="font-size: 3rem;">
                            <i class="fas fa-exclamation-circle"></i>
                        </div>
                        <h5 class="fw-800 mb-2">عذراً، حدث خطأ</h5>
                        <p class="text-muted mb-4">${message}</p>
                        <button type="button" class="btn btn-spf px-5" data-bs-dismiss="modal">موافق</button>
                    </div>
                </div>
            </div>
        </div>`;
        document.body.insertAdjacentHTML('beforeend', modalHTML);
        const modal = new bootstrap.Modal(document.getElementById(modalId));
        modal.show();
    },

    renderInquiries: function (inquiries) {
        if (!inquiries || !inquiries.length) return;

        const main = document.querySelector('main.spf-main');
        if (!main) return;

        const html = `
        <div class="inquiry-panel">
            <div class="inquiry-header">
                <i class="fas fa-question-circle"></i>
                <span>الاستفسارات والتوضيحات</span>
            </div>
            <div class="inquiry-body">
                <ul class="inquiry-list">
                    ${inquiries.map(item => `<li class="inquiry-item">${item}</li>`).join('')}
                </ul>
            </div>
        </div>`;

        main.insertAdjacentHTML('beforeend', html);
    }
};

// Handle Payment Method Fields Toggling
document.addEventListener('change', function (e) {
    if (e.target && e.target.name === 'paymentMethod') {
        const val = e.target.value;
        const grid = e.target.closest('.payment-methods-grid');
        const container = (grid && grid.parentElement) || e.target.closest('form') || document;
        const cardFields = container.querySelector('[id^="cardDetails"]');
        const walletFields = container.querySelector('[id^="walletDetails"]');

        // Handle Active Classes
        container.querySelectorAll('.payment-method-card').forEach(card => {
            card.classList.toggle('active', card.querySelector('input').checked);
        });

        // Toggle Fields
        if (cardFields) {
            cardFields.style.display = (val === 'card') ? 'block' : 'none';
        }
        if (walletFields) {
            walletFields.style.display = (val === 'wallet') ? 'block' : 'none';
        }
    }
});

// Initial Active State for payment cards
document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.payment-method-card input:checked').forEach(input => {
        input.closest('.payment-method-card').classList.add('active');
    });
});
