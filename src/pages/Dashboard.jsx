import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

import { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import { transactions as initialData } from "../data/mock";

export default function Dashboard() {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem("transactions");
    return saved ? JSON.parse(saved) : initialData;
  });

  const [categories, setCategories] = useState(() => {
    const saved = localStorage.getItem("categories");
    return saved ? JSON.parse(saved) : ["Food", "Transport", "Salary", "Other"];
  });

  const [isOpen, setIsOpen] = useState(false);
  const [catOpen, setCatOpen] = useState(false);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const [newCategory, setNewCategory] = useState("");

  const [form, setForm] = useState({
    type: "expense",
    amount: "",
    category: "",
    description: "",
    date: "",
  });

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem("categories", JSON.stringify(categories));
  }, [categories]);

  function deleteTransaction(id) {
    setTransactions(transactions.filter((t) => t.id !== id));
  }

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function addCategory() {
    if (!newCategory.trim()) return;

    if (categories.includes(newCategory)) return;

    setCategories([...categories, newCategory]);
    setForm((prev) => ({ ...prev, category: newCategory }));
    setNewCategory("");
  }

  function addTransaction() {
    const categoryFinal =
      form.category === "__new" ? newCategory : form.category;

    if (!form.amount || !categoryFinal || !form.description) return;

    const newTransaction = {
      id: Date.now(),
      ...form,
      category: categoryFinal,
      amount: Number(form.amount),
    };

    setTransactions([newTransaction, ...transactions]);

    setForm({
      type: "expense",
      amount: "",
      category: "",
      description: "",
      date: "",
    });

    setIsOpen(false);
  }

  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((a, b) => a + Number(b.amount), 0);

  const expenses = transactions
    .filter((t) => t.type === "expense")
    .reduce((a, b) => a + Number(b.amount), 0);

  const balance = income - expenses;

  const filtered = transactions
    .filter((t) => (filter === "all" ? true : t.type === filter))
    .filter((t) => {
      const q = search.toLowerCase();
      return (
        t.description.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q)
      );
    });

  const pieData = Object.entries(
    transactions
      .filter((t) => t.type === "expense")
      .reduce((acc, t) => {
        acc[t.category] = (acc[t.category] || 0) + Number(t.amount);
        return acc;
      }, {})
  ).map(([name, value]) => ({ name, value }));

  const COLORS = ["#38bdf8", "#f97316", "#ef4444", "#22c55e", "#a855f7"];

  let running = 0;

  const sorted = [...transactions].sort(
    (a, b) => new Date(a.date) - new Date(b.date)
  );

  const lineData = sorted.map((t) => {
    running += t.type === "income" ? Number(t.amount) : -Number(t.amount);
    return {
      date: t.date || "—",
      balance: running,
    };
  });

  return (
    <MainLayout>
      <div className="p-8 text-white min-h-screen bg-[#0b1220]">
        <div className="max-w-6xl mx-auto space-y-6 text-left">

          {/* HEADER */}
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-bold">Finance Dashboard</h1>
              <p className="text-gray-400 text-sm mt-1">
                Track income & expenses
              </p>
            </div>

            <button
              onClick={() => setIsOpen(true)}
              className="bg-gradient-to-r from-blue-500 to-cyan-500 px-4 py-2 rounded-xl"
            >
              + Add Transaction
            </button>
          </div>

          {/* CONTROLS */}
          <div className="flex gap-3">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search..."
              className="bg-white/5 border border-white/10 px-3 py-2 rounded-xl w-64"
            />

            {["all", "income", "expense"].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className="px-3 py-1 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10"
              >
                {f}
              </button>
            ))}
          </div>

          {/* CARDS */}
          <div className="grid grid-cols-3 gap-4">
            <Card title="Income" value={`+${income} €`} color="text-green-400" />
            <Card title="Expenses" value={`-${expenses} €`} color="text-red-400" />
            <Card
              title="Balance"
              value={`${balance} €`}
              color={balance >= 0 ? "text-green-400" : "text-red-400"}
            />
          </div>

          {/* CHARTS */}
          <div className="grid grid-cols-2 gap-4">

            {/* PIE */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
              <h2 className="font-semibold mb-4">Expenses by Category</h2>

              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={pieData} dataKey="value" nameKey="name" outerRadius={100}>
                      {pieData.map((_, i) => (
                        <Cell key={i} fill={COLORS[i % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* LINE */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
              <h2 className="font-semibold mb-4">Balance Over Time</h2>

              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={lineData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                    <XAxis dataKey="date" stroke="#94a3b8" />
                    <YAxis stroke="#94a3b8" />
                    <Tooltip />
                    <Line type="monotone" dataKey="balance" stroke="#38bdf8" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* TRANSACTIONS */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
            <h2 className="font-semibold mb-4">Transactions</h2>

            {filtered.map((t) => (
              <div
                key={t.id}
                className="flex justify-between items-start py-4 px-2 hover:bg-white/5 rounded-xl"
              >
                <div>
                  <p className="font-medium">{t.description}</p>
                  <p className="text-gray-400 text-sm">
                    {t.category} • {t.date}
                  </p>
                </div>

                <div className="flex items-center gap-3">

                  <span
                    className={`px-3 py-1 text-xs rounded-full border ${
                      t.type === "income"
                        ? "bg-green-500/10 text-green-400 border-green-500/20"
                        : "bg-red-500/10 text-red-400 border-red-500/20"
                    }`}
                  >
                    {t.type.toUpperCase()}
                  </span>

                  <p className={t.type === "income" ? "text-green-400" : "text-red-400"}>
                    {t.type === "income" ? "+" : "-"}
                    {t.amount} €
                  </p>

                  <button
                    onClick={() => deleteTransaction(t.id)}
                    className="text-gray-500 hover:text-red-400"
                  >
                    ✕
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* MODAL */}
          {isOpen && (
            <div className="fixed inset-0 bg-black/80 flex items-center justify-center">
              <div className="relative bg-[#0b1220] border border-white/10 rounded-2xl p-6 w-96">

                <button
                  onClick={() => setIsOpen(false)}
                  className="absolute top-3 right-3 text-gray-400 hover:text-red-400"
                >
                  ✕
                </button>

                <h2 className="text-xl font-bold mb-4">Add Transaction</h2>

                <div className="space-y-3">

                  {/* TYPE */}
                  {/* TYPE TOGGLE */}
<div className="w-full p-1 bg-white/5 border border-white/10 rounded-xl flex relative">
  
  {/* SLIDER BACKGROUND */}
  <div
    className={`absolute top-1 bottom-1 w-1/2 rounded-lg transition-all duration-300
    ${form.type === "income" ? "left-1 bg-green-500/20" : "left-1/2 bg-red-500/20"}`}
  />

  {/* INCOME */}
  <button
    type="button"
    onClick={() => setForm({ ...form, type: "income" })}
    className={`relative z-10 w-1/2 py-2 text-sm font-medium transition
      ${form.type === "income" ? "text-green-400" : "text-gray-400 hover:text-white"}`}
  >
    Income
  </button>

  {/* EXPENSE */}
  <button
    type="button"
    onClick={() => setForm({ ...form, type: "expense" })}
    className={`relative z-10 w-1/2 py-2 text-sm font-medium transition
      ${form.type === "expense" ? "text-red-400" : "text-gray-400 hover:text-white"}`}
  >
    Expense
  </button>
</div>

                  <input
                    name="amount"
                    placeholder="Amount"
                    value={form.amount}
                    onChange={handleChange}
                    className="w-full p-2 bg-white/5 rounded-xl"
                  />

                  {/* CUSTOM CATEGORY DROPDOWN */}
                  <div className="relative">

                    <button
                      type="button"
                      onClick={() => setCatOpen(!catOpen)}
                      className="w-full p-2 bg-white/5 border border-white/10 rounded-xl flex justify-between"
                    >
                      {form.category || "Select category"}
                      <span>▾</span>
                    </button>

                    {catOpen && (
                      <div className="absolute mt-2 w-full bg-[#0b1220] border border-white/10 rounded-xl z-50">
                        {categories.map((cat) => (
                          <div
                            key={cat}
                            onClick={() => {
                              setForm({ ...form, category: cat });
                              setCatOpen(false);
                            }}
                            className="p-2 hover:bg-white/5 cursor-pointer"
                          >
                            {cat}
                          </div>
                        ))}

                        <div
                          onClick={() => {
                            setForm({ ...form, category: "__new" });
                            setCatOpen(false);
                          }}
                          className="p-2 text-cyan-400 hover:bg-white/5 cursor-pointer"
                        >
                          + Add new category
                        </div>
                      </div>
                    )}
                  </div>

                  {/* NEW CATEGORY INPUT */}
                  {form.category === "__new" && (
                    <div className="flex gap-2">
                      <input
                        value={newCategory}
                        onChange={(e) => setNewCategory(e.target.value)}
                        placeholder="New category"
                        className="flex-1 p-2 bg-white/5 rounded-xl"
                      />
                      <button
                        onClick={() => {
                          if (!newCategory.trim()) return;
                          setCategories([...categories, newCategory]);
                          setForm((prev) => ({ ...prev, category: newCategory }));
                          setNewCategory("");
                        }}
                        className="bg-cyan-500 px-3 rounded-xl"
                      >
                        Add
                      </button>
                    </div>
                  )}

                  <input
                    name="description"
                    placeholder="Description"
                    value={form.description}
                    onChange={handleChange}
                    className="w-full p-2 bg-white/5 rounded-xl"
                  />

                  <input
                    type="date"
                    name="date"
                    value={form.date}
                    onChange={handleChange}
                    className="w-full p-2 bg-white/5 rounded-xl"
                  />

                  <button
                    onClick={addTransaction}
                    className="w-full bg-gradient-to-r from-emerald-400 to-cyan-500 py-2 rounded-xl"
                  >
                    Save
                  </button>

                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </MainLayout>
  );
}

/* CARD */
function Card({ title, value, color }) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
      <p className="text-gray-400 text-sm">{title}</p>
      <h2 className={`text-2xl font-bold mt-1 ${color}`}>{value}</h2>
    </div>
  );
}