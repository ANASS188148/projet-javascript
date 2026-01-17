
export const translations = {
    en: {
        title: "Digital Library",
        dashboard: "Dashboard",
        books: "Books",
        loans: "Loans",
        members: "Members",
        authors: "Authors",
        users: "System Users",
        logout: "Logout",
        language: "Language",
        welcome: "Welcome",
        stats: "Statistics"
    },
    fr: {
        title: "Bibliothèque Numérique",
        dashboard: "Tableau de Bord",
        books: "Livres",
        loans: "Emprunts",
        members: "Adhérents",
        authors: "Auteurs",
        users: "Utilisateurs",
        logout: "Déconnexion",
        language: "Langue",
        welcome: "Bienvenue",
        stats: "Statistiques"
    },
    ar: {
        title: "المكتبة الرقمية",
        dashboard: "لوحة القيادة",
        books: "كتب",
        loans: "إعارات",
        members: "أعضاء",
        authors: "مؤلفون",
        users: "مستخدمين",
        logout: "تسجيل خروج",
        language: "لغة",
        welcome: "أهلاً بك",
        stats: "إحصائيات"
    }
};

let currentLang = localStorage.getItem('lang') || 'fr'; // Default to French as per query context

export async function initI18n() {
    setLanguage(currentLang);
    return {
        t: (key) => translations[currentLang][key] || key,
        setLanguage
    };
}

export function setLanguage(lang) {
    if (!translations[lang]) return;
    currentLang = lang;
    localStorage.setItem('lang', lang);

    // Direction
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

    updateDOM();
}

export function t(key) {
    return translations[currentLang][key] || key;
}

function updateDOM() {
    // Basic reactive update - in a full app we might use a better binding system
    // Re-render sidebar/navbar components to apply text changes
    const event = new CustomEvent('languageChanged', { detail: currentLang });
    document.dispatchEvent(event);
}
