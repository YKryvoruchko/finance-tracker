import MainLayout from "../layouts/MainLayout";
import { translations } from "../data/translations";
import { useState, useEffect } from "react";

export default function Settings() {
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem("language") || "en";
  });

  const t = translations[language];

  const handleClearData = () => {
    if (window.confirm("Are you sure you want to clear all data? This cannot be undone!")) {
      localStorage.removeItem("transactions");
      localStorage.removeItem("categories");
      alert("Data cleared successfully!");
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
      <div className="p-8 text-white min-h-screen bg-[#0b1220]">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl font-bold mb-2">⚙️ Settings</h1>
          <p className="text-gray-400 mb-8">Manage your application settings</p>

          {/* LANGUAGE SETTINGS */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-6">
            <h2 className="text-xl font-bold mb-4">🌐 Language</h2>
            <div className="flex gap-2">
              {[
                { code: "en", flag: "🇬🇧", name: "English" },
                { code: "ru", flag: "🇷🇺", name: "Русский" },
                { code: "uk", flag: "🇺🇦", name: "Українська" },
                { code: "ro", flag: "🇷🇴", name: "Română" },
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
                  {lang.flag} {lang.name}
                </button>
              ))}
            </div>
          </div>

          {/* DATA MANAGEMENT */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
            <h2 className="text-xl font-bold mb-4">💾 Data Management</h2>
            <div className="space-y-3">
              <button
                onClick={handleExportData}
                className="w-full bg-gradient-to-r from-cyan-400 to-blue-500 px-6 py-3 rounded-xl font-medium hover:shadow-lg transition"
              >
                📥 Export Data (Backup)
              </button>
              <button
                onClick={handleClearData}
                className="w-full bg-red-500/20 border border-red-400 text-red-400 px-6 py-3 rounded-xl font-medium hover:bg-red-500/30 transition"
              >
                🗑️ Clear All Data
              </button>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
