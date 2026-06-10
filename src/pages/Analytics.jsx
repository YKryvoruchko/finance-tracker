import MainLayout from "../layouts/MainLayout";
import { translations } from "../data/translations";
import { useState } from "react";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

export default function Analytics() {
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem("language") || "en";
  });

  const t = translations[language];

  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem("transactions");
    return saved ? JSON.parse(saved) : [];
  });

  // Monthly data for bar chart
  const monthlyData = {};
  transactions.forEach((t) => {
    const month = t.date ? t.date.substring(0, 7) : "Unknown";
    if (!monthlyData[month]) {
      monthlyData[month] = { income: 0, expense: 0 };
    }
    if (t.type === "income") {
      monthlyData[month].income += Number(t.amount);
    } else {
      monthlyData[month].expense += Number(t.amount);
    }
  });

  const barChartData = Object.keys(monthlyData)
    .sort()
    .map((month) => ({
      month,
      income: monthlyData[month].income,
      expense: monthlyData[month].expense,
      balance: monthlyData[month].income - monthlyData[month].expense,
    }));

  // Category breakdown for pie chart
  const categoryData = {};
  transactions
    .filter((t) => t.type === "expense")
    .forEach((t) => {
      categoryData[t.category] = (categoryData[t.category] || 0) + Number(t.amount);
    });

  const pieChartData = Object.entries(categoryData).map(([name, value]) => ({
    name,
    value,
  }));

  // Daily balance trend for line chart
  let running = 0;
  const sorted = [...transactions].sort(
    (a, b) => new Date(a.date) - new Date(b.date)
  );

  const lineChartData = sorted.map((t) => {
    running += t.type === "income" ? Number(t.amount) : -Number(t.amount);
    return {
      date: t.date || "—",
      balance: running,
      name: t.description,
    };
  });

  // Monthly income / expense trend
  const incomeExpenseTrendData = barChartData.map((item) => ({
    ...item,
    income: item.income,
    expense: item.expense,
  }));

  // Daily transaction volume
  const dailyVolumeData = Object.entries(
    transactions.reduce((acc, t) => {
      const date = t.date || "Unknown";
      acc[date] = acc[date] || { date, count: 0 };
      acc[date].count += 1;
      return acc;
    }, {})
  )
    .map(([_, value]) => value)
    .sort((a, b) => new Date(a.date) - new Date(b.date));

  // Statistics
  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((a, b) => a + Number(b.amount), 0);

  const totalExpense = transactions
    .filter((t) => t.type === "expense")
    .reduce((a, b) => a + Number(b.amount), 0);

  const totalBalance = totalIncome - totalExpense;
  const avgExpense = transactions.filter((t) => t.type === "expense").length > 0
    ? (totalExpense / transactions.filter((t) => t.type === "expense").length).toFixed(2)
    : 0;

  const COLORS = ["#38bdf8", "#f97316", "#ef4444", "#22c55e", "#a855f7", "#ec4899"];

  return (
    <MainLayout>
      <div className="p-8 text-white min-h-screen bg-panel">
        <div className="w-full mx-auto">
          <h1 className="text-3xl font-bold mb-2">📊 {t.nav.analytics}</h1>
          <p className="text-gray-400 mb-8">{t.pages.analyticsSubtitle}</p>

          {/* STATISTICS CARDS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <div className="bg-gradient-to-br from-green-500/10 to-green-500/5 border border-green-500/20 rounded-2xl p-6">
              <p className="text-green-400 text-sm mb-2">{t.stats.totalIncome}</p>
              <p className="text-3xl font-bold text-green-400">+{totalIncome.toFixed(2)} €</p>
            </div>
            <div className="bg-gradient-to-br from-red-500/10 to-red-500/5 border border-red-500/20 rounded-2xl p-6">
              <p className="text-red-400 text-sm mb-2">{t.stats.totalExpenses}</p>
              <p className="text-3xl font-bold text-red-400">-{totalExpense.toFixed(2)} €</p>
            </div>
            <div className={`bg-gradient-to-br border rounded-2xl p-6 ${
              totalBalance >= 0
                ? "from-blue-500/10 to-blue-500/5 border-blue-500/20"
                : "from-red-500/10 to-red-500/5 border-red-500/20"
            }`}>
              <p className={totalBalance >= 0 ? "text-blue-400 text-sm mb-2" : "text-red-400 text-sm mb-2"}>
                {t.stats.totalBalance}
              </p>
              <p className={`text-3xl font-bold ${
                totalBalance >= 0 ? "text-blue-400" : "text-red-400"
              }`}>
                {totalBalance >= 0 ? "+" : ""}{totalBalance.toFixed(2)} €
              </p>
            </div>
            <div className="bg-gradient-to-br from-orange-500/10 to-orange-500/5 border border-orange-500/20 rounded-2xl p-6">
              <p className="text-orange-400 text-sm mb-2">{t.stats.avgTransaction}</p>
              <p className="text-3xl font-bold text-orange-400">{avgExpense} €</p>
            </div>
          </div>

          {/* MONTHLY COMPARISON CHART */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-8">
            <h2 className="text-xl font-bold mb-4">📈 {t.analytics.monthlyComparison}</h2>
            {barChartData.length > 0 ? (
              <div className="h-96">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={barChartData} margin={{ top: 20, right: 20, left: 0, bottom: 20 }} barCategoryGap="25%">
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                    <XAxis dataKey="month" stroke="#94a3b8" interval={0} tick={{ fontSize: 12 }} angle={-20} textAnchor="end" />
                    <YAxis stroke="#94a3b8" />
                    <Tooltip
                      contentStyle={{ backgroundColor: "#0f172a", border: "1px solid #334155" }}
                      labelStyle={{ color: "#fff" }}
                    />
                    <Legend />
                    <Bar dataKey="income" fill="#22c55e" name={t.stats.totalIncome} />
                    <Bar dataKey="expense" fill="#ef4444" name={t.stats.totalExpenses} />
                    <Bar dataKey="balance" fill="#38bdf8" name={t.stats.totalBalance} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <p className="text-gray-400 text-center py-8">{t.analytics.noData}</p>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            {/* CATEGORY BREAKDOWN PIE CHART */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
              <h2 className="text-xl font-bold mb-4">🥧 {t.charts.expensesByCategory}</h2>
              {pieChartData.length > 0 ? (
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={pieChartData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={false}
                        outerRadius={100}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {pieChartData.map((entry, index) => (
                          <Cell
                            key={`cell-${index}`}
                            fill={COLORS[index % COLORS.length]}
                          />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{ backgroundColor: "#0f172a", border: "1px solid #334155" }}
                        labelStyle={{ color: "#fff" }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              ) : (
                <p className="text-gray-400 text-center py-8">{t.analytics.noExpenseData}</p>
              )}
            </div>

            {/* CATEGORY TABLE */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
              <h2 className="text-xl font-bold mb-4">📊 {t.analytics.categoryDetails}</h2>
              <div className="space-y-2 max-h-80 overflow-y-auto">
                {pieChartData.length > 0 ? (
                  pieChartData
                    .sort((a, b) => b.value - a.value)
                    .map((item, index) => (
                      <div
                        key={index}
                        className="flex justify-between items-center p-3 bg-white/5 rounded-lg hover:bg-white/10"
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className="w-4 h-4 rounded-full"
                            style={{ backgroundColor: COLORS[index % COLORS.length] }}
                          />
                          <span>{item.name}</span>
                        </div>
                        <span className="font-semibold">{item.value.toFixed(2)} €</span>
                      </div>
                    ))
                ) : (
                  <p className="text-gray-400">{t.analytics.noData}</p>
                )}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
              <h2 className="text-xl font-bold mb-4">📈 {t.analytics.incomeVsExpenseTrend}</h2>
              {incomeExpenseTrendData.length > 0 ? (
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={incomeExpenseTrendData} margin={{ top: 20, right: 20, left: 0, bottom: 20 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                      <XAxis dataKey="month" stroke="#94a3b8" interval={0} tick={{ fontSize: 12 }} angle={-20} textAnchor="end" />
                      <YAxis stroke="#94a3b8" />
                      <Tooltip
                        contentStyle={{ backgroundColor: "#0f172a", border: "1px solid #334155" }}
                        labelStyle={{ color: "#fff" }}
                      />
                      <Legend />
                      <Line type="monotone" dataKey="income" stroke="#22c55e" strokeWidth={2} />
                      <Line type="monotone" dataKey="expense" stroke="#ef4444" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              ) : (
                <p className="text-gray-400 text-center py-8">{t.analytics.noData}</p>
              )}
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
              <h2 className="text-xl font-bold mb-4">📊 {t.analytics.dailyVolume}</h2>
              {dailyVolumeData.length > 0 ? (
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={dailyVolumeData} margin={{ top: 20, right: 20, left: 0, bottom: 20 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                      <XAxis dataKey="date" stroke="#94a3b8" interval={0} tick={{ fontSize: 12 }} angle={-20} textAnchor="end" />
                      <YAxis stroke="#94a3b8" />
                      <Tooltip
                        contentStyle={{ backgroundColor: "#0f172a", border: "1px solid #334155" }}
                        labelStyle={{ color: "#fff" }}
                      />
                      <Bar dataKey="count" fill="#38bdf8" name={t.transactions.title} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              ) : (
                <p className="text-gray-400 text-center py-8">{t.analytics.noData}</p>
              )}
            </div>
          </div>

          {/* BALANCE TREND CHART */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
            <h2 className="text-xl font-bold mb-4">📉 {t.analytics.balanceTrend}</h2>
            {lineChartData.length > 0 ? (
              <div className="h-96">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={lineChartData} margin={{ top: 20, right: 20, left: 0, bottom: 20 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                    <XAxis dataKey="date" stroke="#94a3b8" interval={0} tick={{ fontSize: 12 }} angle={-20} textAnchor="end" />
                    <YAxis stroke="#94a3b8" />
                    <Tooltip
                      contentStyle={{ backgroundColor: "#0f172a", border: "1px solid #334155" }}
                      labelStyle={{ color: "#fff" }}
                    />
                    <Line
                      type="monotone"
                      dataKey="balance"
                      stroke="#38bdf8"
                      strokeWidth={3}
                      dot={false}
                      name={t.stats.totalBalance}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <p className="text-gray-400 text-center py-8">{t.analytics.noData}</p>
            )}
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
