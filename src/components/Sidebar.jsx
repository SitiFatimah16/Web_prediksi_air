import { FiGrid, FiClock, FiSettings, FiLogOut, FiDroplet } from "react-icons/fi";
import { useNavigate, useLocation } from "react-router-dom";

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem("loggedIn");
    navigate("/");
  };

  // Fungsi bantu untuk aktif state
  const isActive = (path) =>
    location.pathname === path
      ? "text-blue-600 bg-blue-50 font-medium"
      : "text-gray-600 hover:bg-gray-50";

  return (
    <div className="h-screen w-60 bg-white border-r flex flex-col justify-between fixed left-0 top-0 shadow-sm">
      <div>
        {/* 🔹 Logo Section */}
        <div className="flex items-center space-x-2 px-6 py-6 border-b">
          <div className="bg-blue-100 p-2 rounded-lg">
            <FiDroplet className="text-blue-600 w-5 h-5" />
          </div>
          <div>
            <h1 className="font-bold text-blue-600">SMART WASTEWATER</h1>
            <p className="text-xs text-gray-500">Water Quality Monitor</p>
          </div>
        </div>

        {/* 🔹 Navigation */}
        <nav className="mt-4">
          <button
            onClick={() => navigate("/dashboard")}
            className={`w-full text-left px-6 py-3 flex items-center space-x-2 transition ${isActive(
              "/dashboard"
            )}`}
          >
            <FiGrid /> <span>Dashboard</span>
          </button>

          <button
            onClick={() => navigate("/history")}
            className={`w-full text-left px-6 py-3 flex items-center space-x-2 transition ${isActive(
              "/history"
            )}`}
          >
            <FiClock /> <span>Riwayat Data</span>
          </button>

          <button
            onClick={() => navigate("/settings")}
            className={`w-full text-left px-6 py-3 flex items-center space-x-2 transition ${isActive(
              "/settings"
            )}`}
          >
            <FiSettings /> <span>Pengaturan</span>
          </button>
        </nav>
      </div>

      {/* 🔹 Logout Button */}
      <div className="px-6 py-4">
        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center space-x-2 text-gray-600 hover:text-red-500 border border-gray-200 rounded-md py-2 text-sm"
        >
          <FiLogOut /> <span>Keluar</span>
        </button>
      </div>
    </div>
  );
}
