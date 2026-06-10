import { Link, useLocation } from "react-router-dom";

export default function Sidebar() {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path ? "text-white border-l-4 border-cyan-400 pl-3" : "pl-4";
  };

  return (
    <div className="w-64 bg-[#0f172a] border-r border-gray-800 p-5 h-screen sticky top-0">
      <h1 className="text-xl font-bold mb-8">
        💰 Finance Tracker
      </h1>

      <nav className="space-y-4 text-gray-300">
        <Link
          to="/"
          className={`block hover:text-white cursor-pointer transition ${isActive("/")}`}
        >
          📊 Dashboard
        </Link>
        <Link
          to="/analytics"
          className={`block hover:text-white cursor-pointer transition ${isActive("/analytics")}`}
        >
          📈 Analytics
        </Link>
        <Link
          to="/categories"
          className={`block hover:text-white cursor-pointer transition ${isActive("/categories")}`}
        >
          📂 Categories
        </Link>
        <Link
          to="/profile"
          className={`block hover:text-white cursor-pointer transition ${isActive("/profile")}`}
        >
          👤 Profile
        </Link>
        <Link
          to="/settings"
          className={`block hover:text-white cursor-pointer transition ${isActive("/settings")}`}
        >
          ⚙️ Settings
        </Link>
      </nav>
    </div>
  );
}