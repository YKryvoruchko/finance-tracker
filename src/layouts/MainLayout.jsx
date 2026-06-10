import Sidebar from "../components/Sidebar";

export default function MainLayout({ children }) {
  return (
    <div className="flex min-h-screen w-full bg-navy-900 text-white">
      <Sidebar />

      <main className="flex-1 w-full p-4 md:p-6 lg:p-8">
        {children}
      </main>
    </div>
  );
}