export default function Sidebar() {
  return (
    <div className="w-64 bg-[#0f172a] border-r border-gray-800 p-5">
      <h1 className="text-xl font-bold mb-8">
        💰 Finance Tracker
      </h1>

      <nav className="space-y-4 text-gray-300">
        <p className="hover:text-white cursor-pointer">
          Dashboard
        </p>
        <p className="hover:text-white cursor-pointer">
          Transactions
        </p>
        <p className="hover:text-white cursor-pointer">
          Categories
        </p>
      </nav>
    </div>
  );
}