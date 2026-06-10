import MainLayout from "../layouts/MainLayout";
import { translations } from "../data/translations";
import { useState, useEffect } from "react";

export default function Categories() {
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem("language") || "en";
  });

  const t = translations[language];

  const [categories, setCategories] = useState(() => {
    const saved = localStorage.getItem("categories");
    return saved ? JSON.parse(saved) : ["Food", "Transport", "Salary", "Other"];
  });

  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem("transactions");
    return saved ? JSON.parse(saved) : [];
  });

  const [newCategory, setNewCategory] = useState("");

  const addCategory = () => {
    if (!newCategory.trim() || categories.includes(newCategory)) return;
    setCategories([...categories, newCategory]);
    localStorage.setItem("categories", JSON.stringify([...categories, newCategory]));
    setNewCategory("");
  };

  const deleteCategory = (cat) => {
    const filtered = categories.filter((c) => c !== cat);
    setCategories(filtered);
    localStorage.setItem("categories", JSON.stringify(filtered));
  };

  const getCategorySum = (cat) => {
    return transactions
      .filter((t) => t.category === cat && t.type === "expense")
      .reduce((acc, t) => acc + Number(t.amount), 0);
  };

  return (
    <MainLayout>
      <div className="p-8 text-white min-h-screen bg-[#0b1220]">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl font-bold mb-2">📂 {t.modal.category}</h1>
          <p className="text-gray-400 mb-8">Manage your expense categories</p>

          {/* ADD CATEGORY */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-6">
            <h2 className="text-xl font-bold mb-4">{t.buttons.add} {t.modal.category}</h2>
            <div className="flex gap-2">
              <input
                type="text"
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
                placeholder={t.modal.newCategory}
                className="flex-1 p-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500"
              />
              <button
                onClick={addCategory}
                className="bg-gradient-to-r from-emerald-400 to-cyan-500 px-6 py-3 rounded-xl font-medium"
              >
                {t.buttons.add}
              </button>
            </div>
          </div>

          {/* CATEGORIES LIST */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
            <h2 className="text-xl font-bold mb-4">All Categories</h2>
            <div className="space-y-3">
              {categories.map((cat) => (
                <div
                  key={cat}
                  className="flex justify-between items-center p-4 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10"
                >
                  <div>
                    <p className="font-semibold">{cat}</p>
                    <p className="text-gray-400 text-sm">Total spent: {getCategorySum(cat)} €</p>
                  </div>
                  <button
                    onClick={() => deleteCategory(cat)}
                    className="text-gray-500 hover:text-red-400 text-2xl"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
