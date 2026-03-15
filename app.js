// ============================================
// מעגל הקינים הערביים - Portal Logic
// ============================================

// --- Configuration ---
const SHARED_PASSWORD = 'noalarab';
const ADMIN_PASSWORD = 'admin2024';

// --- Available Colors ---
const COLORS = [
    { name: 'amber', hex: '#C8842E' },
    { name: 'blue', hex: '#2563EB' },
    { name: 'green', hex: '#16A34A' },
    { name: 'purple', hex: '#7C3AED' },
    { name: 'orange', hex: '#EA580C' },
    { name: 'pink', hex: '#DB2777' },
    { name: 'teal', hex: '#0D9488' },
    { name: 'indigo', hex: '#4F46E5' },
    { name: 'brown', hex: '#92400E' },
    { name: 'cyan', hex: '#0891B2' },
    { name: 'rose', hex: '#E11D48' },
    { name: 'slate', hex: '#475569' }
];

// --- Available Icons (expanded) ---
const ICONS = {
    printer: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9V2h12v7"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>',
    monitor: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>',
    users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
    globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
    calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
    folder: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
    settings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
    chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>',
    link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>',
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>',
    camera: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>',
    map: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
    clipboard: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1" ry="1"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
    truck: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>',
    coffee: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/><line x1="6" y1="1" x2="6" y2="4"/><line x1="10" y1="1" x2="10" y2="4"/><line x1="14" y1="1" x2="14" y2="4"/></svg>',
    music: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>',
    video: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg>',
    award: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg>',
    target: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>',
    gift: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/><line x1="12" y1="22" x2="12" y2="7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></svg>',
    file: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>',
    database: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>',
    message: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>'
};

// --- File Type Icons ---
const FILE_TYPES = {
    pdf: {
        label: 'PDF',
        labelAr: 'PDF',
        color: '#DC2626',
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><path d="M9 15v-2h1.5a1.5 1.5 0 0 1 0 3H9z"/></svg>'
    },
    ppt: {
        label: 'PPT',
        labelAr: 'PPT',
        color: '#EA580C',
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><rect x="8" y="13" width="8" height="4" rx="1"/></svg>'
    },
    doc: {
        label: 'DOC',
        labelAr: 'DOC',
        color: '#2563EB',
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>'
    },
    xls: {
        label: 'XLS',
        labelAr: 'XLS',
        color: '#16A34A',
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="12" y2="17"/><line x1="12" y1="13" x2="8" y2="17"/></svg>'
    },
    other: {
        label: 'קובץ',
        labelAr: 'ملف',
        color: '#6B7280',
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>'
    }
};

// --- Default Links ---
const DEFAULT_LINKS = [
    {
        id: '1',
        nameHe: 'דפוס',
        nameAr: 'مطبعة',
        descHe: 'מערכת הדפוס והצילום',
        descAr: 'نظام الطباعة والتصوير',
        url: 'https://dfus.appsecure.co/',
        icon: 'printer',
        color: '#C8842E',
        image: ''
    },
    {
        id: '2',
        nameHe: "אנג'יני",
        nameAr: 'إنجيني',
        descHe: 'פלטפורמת האפליקציות',
        descAr: 'منصة التطبيقات',
        url: 'https://app.engini.io/enginiapps/134c4943-0ccf-4fe1-8257-158f2e63d302',
        icon: 'monitor',
        color: '#2563EB',
        image: ''
    },
    {
        id: '3',
        nameHe: 'לב אדום',
        nameAr: 'قلب أحمر',
        descHe: 'מערכת לב אדום',
        descAr: 'نظام القلب الأحمر',
        url: 'https://levadom2.noal.org.il/login/?next=/',
        icon: 'heart',
        color: '#E11D48',
        image: ''
    },
    {
        id: '4',
        nameHe: 'שביבא',
        nameAr: 'شبيبة',
        descHe: 'מערכת ניהול חניכים',
        descAr: 'نظام إدارة المتدربين',
        url: 'https://shabiba.noal.org.il/',
        icon: 'users',
        color: '#16A34A',
        image: ''
    }
];

// --- State ---
let currentLang = 'he';
let selectedIcon = 'globe';
let selectedColor = '#C8842E';
let links = [];
let documents = [];
let selectedFileType = 'pdf';

// --- DOM Elements ---
const loginScreen = document.getElementById('login-screen');
const portalScreen = document.getElementById('portal-screen');
const adminScreen = document.getElementById('admin-screen');
const loginForm = document.getElementById('login-form');
const passwordInput = document.getElementById('password');
const errorMsg = document.getElementById('error-msg');
const cardsGrid = document.getElementById('cards-grid');
const adminLoginForm = document.getElementById('admin-login-form');
const adminLoginView = document.getElementById('admin-login-view');
const adminPanelView = document.getElementById('admin-panel-view');
const adminPasswordInput = document.getElementById('admin-password');
const adminErrorMsg = document.getElementById('admin-error-msg');
const addLinkForm = document.getElementById('add-link-form');
const adminLinksList = document.getElementById('admin-links-list');
const iconPicker = document.getElementById('icon-picker');
const colorPicker = document.getElementById('color-picker');
const docsGrid = document.getElementById('docs-grid');
const addDocForm = document.getElementById('add-doc-form');
const adminDocsList = document.getElementById('admin-docs-list');
const fileTypePicker = document.getElementById('file-type-picker');

// --- Helpers ---
function hexToRgba(hex, alpha) {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2, 5);
}

// --- Links Management ---
function loadLinks() {
    const stored = localStorage.getItem('portal-links');
    if (stored) {
        links = JSON.parse(stored);
    } else {
        links = [...DEFAULT_LINKS];
        saveLinks();
    }
}

function saveLinks() {
    localStorage.setItem('portal-links', JSON.stringify(links));
}

// --- Render Portal Cards ---
function renderCards() {
    const isArabic = currentLang === 'ar';
    cardsGrid.innerHTML = links.map(link => {
        const color = link.color || '#C8842E';
        const bgLight = hexToRgba(color, 0.1);
        const hasImage = link.image && link.image.trim();
        const iconContent = hasImage
            ? `<img src="${link.image}" alt="" onerror="this.parentElement.innerHTML='${(ICONS[link.icon] || ICONS.link).replace(/'/g, "\\'")}';">`
            : (ICONS[link.icon] || ICONS.link);

        return `
        <a href="${link.url}" target="_blank" rel="noopener noreferrer" class="card" style="--card-color: ${color}">
            <div class="card-icon" style="background: ${bgLight}; color: ${color}">
                ${iconContent}
            </div>
            <h3 class="card-title">${isArabic ? link.nameAr : link.nameHe}</h3>
            <p class="card-desc">${isArabic ? link.descAr : link.descHe}</p>
        </a>`;
    }).join('');
}

// --- Render Admin Links ---
function renderAdminLinks() {
    const isArabic = currentLang === 'ar';
    if (links.length === 0) {
        adminLinksList.innerHTML = `<div class="empty-state"><p>${isArabic ? 'لا توجد روابط' : 'אין קישורים'}</p></div>`;
        return;
    }
    adminLinksList.innerHTML = links.map(link => {
        const color = link.color || '#C8842E';
        const bgLight = hexToRgba(color, 0.1);
        const hasImage = link.image && link.image.trim();
        const iconContent = hasImage
            ? `<img src="${link.image}" alt="" style="width:28px;height:28px;object-fit:contain;border-radius:4px">`
            : (ICONS[link.icon] || ICONS.link);

        return `
        <div class="admin-link-item">
            <div class="admin-link-color-dot" style="background: ${color}"></div>
            <div class="admin-link-icon" style="background: ${bgLight}; color: ${color}">
                ${iconContent}
            </div>
            <div class="admin-link-info">
                <strong>${isArabic ? link.nameAr : link.nameHe}</strong>
                <small>${link.url}</small>
            </div>
            <button class="admin-link-delete" onclick="deleteLink('${link.id}')" title="${isArabic ? 'حذف' : 'מחיקה'}">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                </svg>
            </button>
        </div>`;
    }).join('');
}

// --- Render Color Picker ---
function renderColorPicker() {
    colorPicker.innerHTML = COLORS.map(c =>
        `<div class="color-option ${c.hex === selectedColor ? 'selected' : ''}"
              style="background: ${c.hex}"
              onclick="selectColor('${c.hex}')"
              title="${c.name}"></div>`
    ).join('');
}

function selectColor(hex) {
    selectedColor = hex;
    renderColorPicker();
    updatePreview();
}

// --- Render Icon Picker ---
function renderIconPicker() {
    iconPicker.innerHTML = Object.entries(ICONS).map(([key, svg]) =>
        `<div class="icon-option ${key === selectedIcon ? 'selected' : ''}"
              onclick="selectIcon('${key}')" title="${key}">
            ${svg}
        </div>`
    ).join('');
}

function selectIcon(key) {
    selectedIcon = key;
    renderIconPicker();
    updatePreview();
}

// --- Live Preview ---
function updatePreview() {
    const nameHe = document.getElementById('new-name-he').value || 'שם המערכת';
    const descHe = document.getElementById('new-desc-he').value || 'תיאור המערכת';
    const nameAr = document.getElementById('new-name-ar').value || 'اسم النظام';
    const descAr = document.getElementById('new-desc-ar').value || 'وصف النظام';
    const imageUrl = document.getElementById('new-image').value.trim();
    const isArabic = currentLang === 'ar';

    const previewIcon = document.getElementById('preview-icon');
    const previewTitle = document.getElementById('preview-title');
    const previewDesc = document.getElementById('preview-desc');
    const previewCard = document.querySelector('.card-preview');

    const bgLight = hexToRgba(selectedColor, 0.1);
    previewIcon.style.background = bgLight;
    previewIcon.style.color = selectedColor;
    previewCard.style.setProperty('--card-color', selectedColor);

    if (imageUrl) {
        previewIcon.innerHTML = `<img src="${imageUrl}" alt="" style="width:40px;height:40px;object-fit:contain;border-radius:6px" onerror="this.outerHTML='${(ICONS[selectedIcon] || ICONS.globe).replace(/'/g, "\\'")}';">`;
    } else {
        previewIcon.innerHTML = ICONS[selectedIcon] || ICONS.globe;
    }

    previewTitle.textContent = isArabic ? nameAr : nameHe;
    previewDesc.textContent = isArabic ? descAr : descHe;
}

// --- Add Link ---
addLinkForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const newLink = {
        id: generateId(),
        nameHe: document.getElementById('new-name-he').value.trim(),
        nameAr: document.getElementById('new-name-ar').value.trim(),
        descHe: document.getElementById('new-desc-he').value.trim(),
        descAr: document.getElementById('new-desc-ar').value.trim(),
        url: document.getElementById('new-url').value.trim(),
        image: document.getElementById('new-image').value.trim(),
        icon: selectedIcon,
        color: selectedColor
    };
    links.push(newLink);
    saveLinks();
    renderCards();
    renderAdminLinks();
    addLinkForm.reset();
    selectedIcon = 'globe';
    selectedColor = '#C8842E';
    renderIconPicker();
    renderColorPicker();
    updatePreview();
});

// Live preview listeners
['new-name-he', 'new-name-ar', 'new-desc-he', 'new-desc-ar', 'new-image'].forEach(id => {
    document.getElementById(id).addEventListener('input', updatePreview);
});

// --- Delete Link ---
function deleteLink(id) {
    const isArabic = currentLang === 'ar';
    const confirmMsg = isArabic ? 'هل أنت متأكد من حذف هذا الرابط؟' : 'האם אתה בטוח שברצונך למחוק קישור זה?';
    if (confirm(confirmMsg)) {
        links = links.filter(l => l.id !== id);
        saveLinks();
        renderCards();
        renderAdminLinks();
    }
}

// --- Documents Management ---
function loadDocuments() {
    const stored = localStorage.getItem('portal-documents');
    if (stored) {
        documents = JSON.parse(stored);
    } else {
        documents = [];
    }
}

function saveDocuments() {
    localStorage.setItem('portal-documents', JSON.stringify(documents));
}

// --- Render Document Cards (Portal) ---
function renderDocuments() {
    const isArabic = currentLang === 'ar';

    if (documents.length === 0) {
        docsGrid.innerHTML = `
            <div class="docs-empty">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                    <polyline points="14 2 14 8 20 8"/>
                </svg>
                <p>${isArabic ? 'لا توجد مستندات بعد' : 'אין מסמכים עדיין'}</p>
            </div>`;
        return;
    }

    docsGrid.innerHTML = documents.map(doc => {
        const ft = FILE_TYPES[doc.fileType] || FILE_TYPES.other;
        const bgLight = hexToRgba(ft.color, 0.1);
        const hasImage = doc.image && doc.image.trim();
        const iconContent = hasImage
            ? `<img src="${doc.image}" alt="" onerror="this.parentElement.innerHTML='${ft.icon.replace(/'/g, "\\'")}';">`
            : ft.icon;
        const typeLabel = doc.fileType !== 'other' ? doc.fileType.toUpperCase() : '';

        return `
        <a href="${doc.url}" target="_blank" rel="noopener noreferrer" class="doc-card">
            <div class="doc-card-icon" style="background: ${bgLight}; color: ${ft.color}">
                ${iconContent}
            </div>
            <div class="doc-card-info">
                <div class="doc-card-name">${isArabic ? doc.nameAr : doc.nameHe}</div>
                ${(isArabic ? doc.descAr : doc.descHe) ? `<div class="doc-card-desc">${isArabic ? doc.descAr : doc.descHe}</div>` : ''}
            </div>
            ${typeLabel ? `<span class="doc-card-type" style="background: ${bgLight}; color: ${ft.color}">${typeLabel}</span>` : ''}
            <div class="doc-card-arrow">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                    <polyline points="15 3 21 3 21 9"/>
                    <line x1="10" y1="14" x2="21" y2="3"/>
                </svg>
            </div>
        </a>`;
    }).join('');
}

// --- Render Admin Documents List ---
function renderAdminDocuments() {
    const isArabic = currentLang === 'ar';
    if (documents.length === 0) {
        adminDocsList.innerHTML = `<div class="empty-state"><p>${isArabic ? 'لا توجد مستندات' : 'אין מסמכים'}</p></div>`;
        return;
    }
    adminDocsList.innerHTML = documents.map(doc => {
        const ft = FILE_TYPES[doc.fileType] || FILE_TYPES.other;
        const bgLight = hexToRgba(ft.color, 0.1);
        const hasImage = doc.image && doc.image.trim();
        const iconContent = hasImage
            ? `<img src="${doc.image}" alt="" style="width:28px;height:28px;object-fit:cover;border-radius:4px">`
            : ft.icon;

        return `
        <div class="admin-link-item">
            <div class="admin-link-color-dot" style="background: ${ft.color}"></div>
            <div class="admin-link-icon" style="background: ${bgLight}; color: ${ft.color}">
                ${iconContent}
            </div>
            <div class="admin-link-info">
                <strong>${isArabic ? doc.nameAr : doc.nameHe}</strong>
                <small>${doc.url}</small>
            </div>
            <button class="admin-link-delete" onclick="deleteDocument('${doc.id}')" title="${isArabic ? 'حذف' : 'מחיקה'}">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                </svg>
            </button>
        </div>`;
    }).join('');
}

// --- File Type Picker ---
function renderFileTypePicker() {
    const isArabic = currentLang === 'ar';
    fileTypePicker.innerHTML = Object.entries(FILE_TYPES).map(([key, ft]) =>
        `<div class="file-type-option ${key === selectedFileType ? 'selected' : ''}"
              onclick="selectFileType('${key}')">
            ${ft.icon}
            <span>${isArabic ? ft.labelAr : ft.label}</span>
        </div>`
    ).join('');
}

function selectFileType(type) {
    selectedFileType = type;
    renderFileTypePicker();
}

// --- Add Document ---
addDocForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const newDoc = {
        id: generateId(),
        nameHe: document.getElementById('doc-name-he').value.trim(),
        nameAr: document.getElementById('doc-name-ar').value.trim(),
        descHe: document.getElementById('doc-desc-he').value.trim(),
        descAr: document.getElementById('doc-desc-ar').value.trim(),
        url: document.getElementById('doc-url').value.trim(),
        fileType: selectedFileType,
        image: document.getElementById('doc-image').value.trim()
    };
    documents.push(newDoc);
    saveDocuments();
    renderDocuments();
    renderAdminDocuments();
    addDocForm.reset();
    selectedFileType = 'pdf';
    renderFileTypePicker();
});

// --- Delete Document ---
function deleteDocument(id) {
    const isArabic = currentLang === 'ar';
    const confirmMsg = isArabic ? 'هل أنت متأكد من حذف هذا المستند؟' : 'האם אתה בטוח שברצונך למחוק מסמך זה?';
    if (confirm(confirmMsg)) {
        documents = documents.filter(d => d.id !== id);
        saveDocuments();
        renderDocuments();
        renderAdminDocuments();
    }
}

// --- Login ---
loginForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const pw = passwordInput.value.trim();

    if (pw === SHARED_PASSWORD) {
        loginScreen.classList.add('hidden');
        portalScreen.classList.remove('hidden');
        sessionStorage.setItem('authenticated', 'true');
        passwordInput.value = '';
        errorMsg.classList.remove('visible');
        passwordInput.classList.remove('error');
    } else {
        passwordInput.classList.add('error');
        errorMsg.classList.add('visible');
        setTimeout(() => {
            passwordInput.classList.remove('error');
        }, 500);
    }
});

// --- Logout ---
function logout() {
    sessionStorage.removeItem('authenticated');
    sessionStorage.removeItem('admin-authenticated');
    portalScreen.classList.add('hidden');
    adminScreen.classList.add('hidden');
    loginScreen.classList.remove('hidden');
    passwordInput.value = '';
}

// --- Admin ---
function openAdminLogin() {
    portalScreen.classList.add('hidden');
    adminScreen.classList.remove('hidden');

    if (sessionStorage.getItem('admin-authenticated') === 'true') {
        adminLoginView.classList.add('hidden');
        adminPanelView.classList.remove('hidden');
        renderAdminLinks();
        renderAdminDocuments();
        renderIconPicker();
        renderColorPicker();
        renderFileTypePicker();
        updatePreview();
    } else {
        adminLoginView.classList.remove('hidden');
        adminPanelView.classList.add('hidden');
    }
    applyLanguage();
}

function backToPortal() {
    adminScreen.classList.add('hidden');
    portalScreen.classList.remove('hidden');
    renderCards();
    renderDocuments();
    applyLanguage();
}

adminLoginForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const pw = adminPasswordInput.value.trim();

    if (pw === ADMIN_PASSWORD) {
        sessionStorage.setItem('admin-authenticated', 'true');
        adminLoginView.classList.add('hidden');
        adminPanelView.classList.remove('hidden');
        adminPasswordInput.value = '';
        adminErrorMsg.classList.remove('visible');
        renderAdminLinks();
        renderAdminDocuments();
        renderIconPicker();
        renderColorPicker();
        renderFileTypePicker();
        updatePreview();
        applyLanguage();
    } else {
        adminPasswordInput.classList.add('error');
        adminErrorMsg.classList.add('visible');
        setTimeout(() => {
            adminPasswordInput.classList.remove('error');
        }, 500);
    }
});

// --- Language Toggle ---
function toggleLanguage() {
    currentLang = currentLang === 'he' ? 'ar' : 'he';
    applyLanguage();
    renderCards();
    renderDocuments();
    if (!adminPanelView.classList.contains('hidden')) {
        renderAdminLinks();
        renderAdminDocuments();
        renderFileTypePicker();
        updatePreview();
    }
}

function applyLanguage() {
    const isArabic = currentLang === 'ar';

    document.documentElement.lang = isArabic ? 'ar' : 'he';
    document.body.classList.toggle('ar', isArabic);

    document.querySelectorAll('[data-he]').forEach(el => {
        el.textContent = isArabic ? el.dataset.ar : el.dataset.he;
    });

    passwordInput.placeholder = isArabic ? 'أدخل كلمة المرور' : 'הכנס סיסמא';

    const toggleText = isArabic ? 'עברית' : 'العربية';
    document.getElementById('lang-toggle-login').textContent = toggleText;
    document.getElementById('lang-toggle-portal').textContent = toggleText;
    const adminLangToggle = document.getElementById('lang-toggle-admin');
    if (adminLangToggle) adminLangToggle.textContent = toggleText;
}

// --- Session Persistence ---
if (sessionStorage.getItem('authenticated') === 'true') {
    loginScreen.classList.add('hidden');
    portalScreen.classList.remove('hidden');
}

// --- Init ---
loadLinks();
loadDocuments();
renderCards();
renderDocuments();
applyLanguage();
