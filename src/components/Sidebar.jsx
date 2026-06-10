import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { translations } from "../data/translations";

export default function Sidebar() {
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [language] = useState(() => localStorage.getItem("language") || "en");
  const t = translations[language];

  const isActive = (path) => {
    return location.pathname === path
      ? "text-white bg-accent-orange/10 border-l-4 border-accent-orange pl-4"
      : "text-gray-300 pl-4";
  };

  const links = [
    { to: "/", label: `📊 ${t.nav.dashboard}` },
    { to: "/analytics", label: `📈 ${t.nav.analytics}` },
    { to: "/categories", label: `📂 ${t.nav.categories}` },
    { to: "/profile", label: `👤 ${t.nav.profile}` },
    { to: "/settings", label: `⚙️ ${t.nav.settings}` },
  ];

  return (
    <>
      {/* Mobile top bar */}
      <div className="md:hidden flex items-center justify-between bg-navy-800 text-white px-4 py-3">
        <div className="flex items-center gap-3">
          <button onClick={() => setOpen(true)} className="text-2xl transition hover:scale-110">☰</button>
          <div className="font-bold">💰 {t.nav.appName}</div>
        </div>
      </div>

      {/* Desktop sidebar */}
      <aside className="hidden md:block w-64 bg-navy-800 border-r border-gray-800 p-5 h-screen sticky top-0">
        <h1 className="text-xl font-bold mb-8">
          💰 {t.nav.appName}
        </h1>

        <nav className="space-y-4">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={`block nav-link-anim cursor-pointer rounded-xl px-3 py-2 transition duration-200 ease-out hover:bg-white/10 hover:text-white ${isActive(l.to)}`}
            >
              {l.label}
            </Link>
          ))}
        </nav>
      </aside>

      {/* Mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black/50" onClick={() => setOpen(false)} />
          <div className="absolute left-0 top-0 bottom-0 w-64 bg-navy-800 p-5">
            <div className="flex items-center justify-between mb-6">
              <div className="font-bold">💰 {t.nav.appName}</div>
              <button onClick={() => setOpen(false)} className="text-xl transition hover:scale-110">✕</button>
            </div>
            <nav className="space-y-4">
              {links.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  onClick={() => setOpen(false)}
                  className={`block nav-link-anim cursor-pointer rounded-xl px-3 py-2 transition duration-200 ease-out hover:bg-white/10 hover:text-white ${isActive(l.to)}`}
                >
                  {l.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      )}
    </>
  );
}