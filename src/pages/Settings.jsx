import MainLayout from "../layouts/MainLayout";
import flagEn from "../assets/flags/en.svg";
import flagRu from "../assets/flags/ru.svg";
import flagUk from "../assets/flags/uk.svg";
import flagRo from "../assets/flags/ro.svg";
import { translations } from "../data/translations";
import { useState, useEffect } from "react";

export default function Settings() {
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem("language") || "en";
  });

  const t = translations[language];

  const handleClearData = () => {
    if (window.confirm(t.settings.confirmClearData)) {
      localStorage.removeItem("transactions");
      localStorage.removeItem("categories");
      alert(t.settings.dataCleared);
      window.location.reload();
    }
  };

  const handleExportData = () => {
    const data = {
      transactions: localStorage.getItem("transactions"),
      categories: localStorage.getItem("categories"),
      exportedAt: new Date().toISOString(),
    };

    const element = document.createElement("a");
    element.setAttribute(
      "href",
      "data:text/plain;charset=utf-8," + encodeURIComponent(JSON.stringify(data, null, 2))
    );
    element.setAttribute("download", "finance-tracker-backup.json");
    element.style.display = "none";
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <MainLayout>
      <div className="p-8 text-white min-h-screen bg-panel">
        <div className="w-full mx-auto">
          <h1 className="text-3xl font-bold mb-2">⚙️ {t.nav.settings}</h1>
          <p className="text-gray-400 mb-8">{t.pages.settingsSubtitle}</p>

          {/* LANGUAGE SETTINGS */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-6">
            <h2 className="text-xl font-bold mb-4">🌐 {t.settings.language}</h2>
            <div className="flex gap-2">
              {[
                { code: "en", flag: flagEn, name: "English" },
                { code: "ru", flag: flagRu, name: "Русский" },
                { code: "uk", flag: flagUk, name: "Українська" },
                { code: "ro", flag: flagRo, name: "Română" },
              ].map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => {
                    localStorage.setItem("language", lang.code);
                    window.location.reload();
                  }}
                  className={`px-4 py-2 rounded-xl transition ${
                    language === lang.code
                      ? "bg-blue-500/30 border border-blue-400"
                      : "bg-white/5 border border-white/10 hover:bg-white/10"
                  }`}
                >
                  <img src={lang.flag} alt={lang.code} className="inline-block w-5 h-5 mr-2" /> {lang.name}
                </button>
              ))}
            </div>
          </div>

          {/* DATA MANAGEMENT */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
            <h2 className="text-xl font-bold mb-4">💾 {t.settings.dataManagement}</h2>
            <div className="space-y-3">
              <button
                onClick={handleExportData}
                className="w-full bg-gradient-to-r from-accent-orange to-accent-deep px-6 py-3 rounded-xl font-medium border border-white/10 transition"
              >
                📥 {t.settings.exportData}
              </button>
              <button
                onClick={handleClearData}
                className="w-full bg-red-500/20 border border-red-400 text-red-400 px-6 py-3 rounded-xl font-medium hover:bg-red-500/30 transition"
              >
                🗑️ {t.settings.clearData}
              </button>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
