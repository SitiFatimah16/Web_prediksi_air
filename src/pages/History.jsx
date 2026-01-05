import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import { Line } from "react-chartjs-2";
import { Chart, CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend } from "chart.js";
import { useState } from "react";
import { FiCalendar, FiFilter } from "react-icons/fi";

Chart.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend);

export default function History() {
  const [filter, setFilter] = useState("24 Jam");

  const dataHistori = [
    { waktu: "8/11/2025, 01:22:33", suhu: 29.7, tds: 212, ph: 7.0, status: "Baik" },
    { waktu: "8/11/2025, 00:22:33", suhu: 25.8, tds: 211, ph: 6.7, status: "Baik" },
    { waktu: "7/11/2025, 23:22:33", suhu: 29.5, tds: 195, ph: 6.9, status: "Baik" },
    { waktu: "7/11/2025, 22:22:33", suhu: 26.3, tds: 197, ph: 6.9, status: "Baik" },
    { waktu: "7/11/2025, 21:22:33", suhu: 27.7, tds: 210, ph: 7.2, status: "Baik" },
    { waktu: "7/11/2025, 20:22:33", suhu: 29.6, tds: 223, ph: 7.2, status: "Baik" },
  ];

  const chartData = {
    labels: dataHistori.map((d) => d.waktu.split(", ")[1]),
    datasets: [
      {
        label: "Suhu (°C)",
        data: dataHistori.map((d) => d.suhu),
        borderColor: "#fb923c",
        backgroundColor: "#fed7aa",
        tension: 0.4,
      },
      {
        label: "TDS (ppm)",
        data: dataHistori.map((d) => d.tds),
        borderColor: "#3b82f6",
        backgroundColor: "#bfdbfe",
        tension: 0.4,
      },
      {
        label: "pH",
        data: dataHistori.map((d) => d.ph),
        borderColor: "#a855f7",
        backgroundColor: "#e9d5ff",
        tension: 0.4,
      },
    ],
  };

  return (
    <div className="flex">
      <Sidebar />
      <main className="ml-60 flex-1 min-h-screen bg-gray-50 p-8 overflow-y-auto">
        <Header />

        {/* ===== Title & Button ===== */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">Riwayat Data</h2>
            <p className="text-gray-500">Lihat dan analisis data historis sensor</p>
          </div>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center space-x-2 shadow">
            <span>⬇️</span>
            <span>Export Data</span>
          </button>
        </div>

        {/* ===== Info Cards ===== */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white p-4 rounded-lg shadow-sm border">
            <p className="text-gray-500 text-sm">Total Records</p>
            <h2 className="text-3xl font-bold text-gray-800 mt-1">50</h2>
          </div>
          <div className="bg-green-50 p-4 rounded-lg shadow-sm border border-green-100">
            <p className="text-gray-500 text-sm">Kualitas Baik</p>
            <h2 className="text-3xl font-bold text-green-600 mt-1">50</h2>
          </div>
          <div className="bg-yellow-50 p-4 rounded-lg shadow-sm border border-yellow-100">
            <p className="text-gray-500 text-sm">Perlu Perhatian</p>
            <h2 className="text-3xl font-bold text-yellow-600 mt-1">0</h2>
          </div>
          <div className="bg-red-50 p-4 rounded-lg shadow-sm border border-red-100">
            <p className="text-gray-500 text-sm">Kualitas Buruk</p>
            <h2 className="text-3xl font-bold text-red-600 mt-1">0</h2>
          </div>
        </div>

        {/* ===== Grafik ===== */}
        <div className="bg-white p-4 rounded-lg shadow-sm mb-8">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-semibold text-gray-700">Tren Data Historis</h3>
            <div className="flex space-x-2">
              {["24 Jam", "7 Hari", "30 Hari"].map((range) => (
                <button
                  key={range}
                  onClick={() => setFilter(range)}
                  className={`px-3 py-1 rounded-md text-sm ${
                    filter === range
                      ? "bg-black text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {range}
                </button>
              ))}
            </div>
          </div>
          <Line
            data={chartData}
            options={{
              responsive: true,
              plugins: { legend: { position: "bottom" } },
            }}
          />
        </div>

        {/* ===== Search & Table ===== */}
        <div className="bg-white p-4 rounded-lg shadow-sm">
          <div className="flex justify-between items-center mb-4">
            <div className="relative w-full md:w-1/3">
              <FiCalendar className="absolute left-3 top-3 text-gray-400" />
              <input
                type="text"
                placeholder="Cari berdasarkan ID, status, atau waktu..."
                className="pl-10 pr-3 py-2 border rounded-md w-full focus:ring-2 focus:ring-blue-400 outline-none text-sm"
              />
            </div>
            <button className="flex items-center space-x-2 px-4 py-2 border rounded-md text-gray-700 hover:bg-gray-100">
              <FiFilter /> <span>Filter</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full text-sm text-left text-gray-600">
              <thead className="bg-gray-100 text-gray-700 font-semibold">
                <tr>
                  <th className="py-3 px-4">Waktu</th>
                  <th className="py-3 px-4 text-center">Suhu (°C)</th>
                  <th className="py-3 px-4 text-center">TDS (ppm)</th>
                  <th className="py-3 px-4 text-center">pH</th>
                  <th className="py-3 px-4 text-center">Status</th>
                </tr>
              </thead>
              <tbody>
                {dataHistori.map((row, i) => (
                  <tr
                    key={i}
                    className="border-b hover:bg-blue-50 transition"
                  >
                    <td className="py-3 px-4 flex items-center space-x-2">
                      <FiCalendar className="text-gray-400" />
                      <span>{row.waktu}</span>
                    </td>
                    <td className="py-3 px-4 text-center">{row.suhu}</td>
                    <td className="py-3 px-4 text-center">{row.tds}</td>
                    <td className="py-3 px-4 text-center">{row.ph}</td>
                    <td className="py-3 px-4 text-center">
                      <span
                        className={`px-3 py-1 text-xs font-medium rounded-full ${
                          row.status === "Baik"
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex justify-between items-center mt-4 text-sm text-gray-500">
            <p>Menampilkan 1–10 dari 50 data</p>
            <div className="flex space-x-1">
              {[1, 2, 3, 4, 5].map((num) => (
                <button
                  key={num}
                  className={`px-3 py-1 rounded-md ${
                    num === 1
                      ? "bg-black text-white"
                      : "bg-gray-100 hover:bg-gray-200"
                  }`}
                >
                  {num}
                </button>
              ))}
            </div>
          </div>
        </div>

        <p className="text-xs text-gray-400 text-center mt-6">
          © 2025 AquaPredict – Data bersumber dari IoT Antares
        </p>
      </main>
    </div>
  );
}
