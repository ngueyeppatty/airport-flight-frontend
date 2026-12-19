import { createContext, useContext, useState } from "react";

const LanguageContext = createContext(null);

const translations = {
  en: {
    welcome: "Welcome",
    dashboard: "Dashboard",
    airports: "Airports",
    flights: "Flights",
    airlines: "Airlines",
    aircraft: "Aircraft",
    schedule: "Flight Schedule",
    users: "Users",
    reports: "Reports",
    notifications: "Notifications",
    activityLogs: "Activity Logs",
    settings: "Settings",
    logout: "Logout",
    search: "Search anything...",
    // Add more translations as needed
  },
  fr: {
    welcome: "Bienvenue",
    dashboard: "Tableau de bord",
    airports: "Aéroports",
    flights: "Vols",
    airlines: "Compagnies aériennes",
    aircraft: "Avions",
    schedule: "Horaire des vols",
    users: "Utilisateurs",
    reports: "Rapports",
    notifications: "Notifications",
    activityLogs: "Journaux d'activité",
    settings: "Paramètres",
    logout: "Déconnexion",
    search: "Rechercher...",
  },
};

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    const saved = localStorage.getItem("skyvista_language");
    return saved || "en";
  });

  const t = (key) => {
    return translations[language]?.[key] || translations.en[key] || key;
  };

  const changeLanguage = (lang) => {
    setLanguage(lang);
    localStorage.setItem("skyvista_language", lang);
  };

  return (
    <LanguageContext.Provider value={{ language, changeLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => useContext(LanguageContext);