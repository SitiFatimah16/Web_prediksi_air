import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import { Line } from "react-chartjs-2";
import { Chart, CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend } from "chart.js";

Chart.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend);

export default function Dashboard() {
  const suhu = 26.0;
  const tds = 163;
  const ph = 7.4;

  const chartOptions = {
    responsive: true,
    plugins: { legend: { position: "bottom" } },
    scales: { y: { beginAtZero: true } },
  };

  const suhuPhData = {
    labels: ["00.00", "00.02", "00.03", "00.04", "00.05", "00.06"],
    datasets: [
      {
        label: "Suhu (°C)",
        data: [25, 26, 28, 27, 26, 25],
        borderColor: "#fb923c",
        backgroundColor: "#fed7aa",
        tension: 0.3,
      },
      {
        label: "pH",
        data: [7, 7.2, 7.3, 7.1, 7.4, 7.4],
        borderColor: "#a855f7",
        backgroundColor: "#e9d5ff",
        tension: 0.3,
      },
    ],
  };

  const tdsData = {
    labels: ["00.00", "00.02", "00.03", "00.04", "00.05", "00.06"],
    datasets: [
      {
        label: "TDS (ppm)",
        data: [190, 175, 163, 185, 210, 195],
        borderColor: "#3b82f6",
        backgroundColor: "#dbeafe",
        tension: 0.3,
      },
    ],
  };

  return (
    <div className="flex">
      <Sidebar />
      <main className="ml-60 flex-1 min-h-screen bg-gray-50 p-8 overflow-y-auto">
        <Header />

        {/* Status Kualitas Air */}
        <div className="bg-white p-5 rounded-lg shadow-sm mb-6">
          <h3 className="font-semibold text-gray-700 mb-2">Status Kualitas Air</h3>
          <div className="flex items-center space-x-3">
            <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">Baik</span>
            <p className="text-gray-600">
              Kualitas air dalam kondisi baik. Bisa lanjut ke tahap selanjutnya!
            </p>
          </div>
        </div>

        {/* Card Parameter */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-orange-400">
            <p className="text-gray-500 text-sm">Suhu Air</p>
            <h2 className="text-3xl font-bold text-orange-500">{suhu}°C</h2>
            <p className="text-xs text-gray-400">Range Normal: 20–30°C</p>
          </div>

          <div className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-blue-400">
            <p className="text-gray-500 text-sm">TDS (Total Dissolved Solids)</p>
            <h2 className="text-3xl font-bold text-blue-600">{tds} ppm</h2>
            <p className="text-xs text-gray-400">Range Normal: 0–300 ppm</p>
          </div>

          <div className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-purple-400">
            <p className="text-gray-500 text-sm">pH Level</p>
            <h2 className="text-3xl font-bold text-purple-600">{ph}</h2>
            <p className="text-xs text-gray-400">Range Normal: 6.5–8.5</p>
          </div>
        </div>

        {/* Grafik */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-4 rounded-lg shadow-sm">
            <h3 className="font-semibold text-gray-700 mb-3">Grafik Suhu & pH</h3>
            <Line data={suhuPhData} options={chartOptions} />
          </div>

          <div className="bg-white p-4 rounded-lg shadow-sm">
            <h3 className="font-semibold text-gray-700 mb-3">Grafik TDS</h3>
            <Line data={tdsData} options={chartOptions} />
          </div>
        </div>

        {/* Rekomendasi AI */}
        <div className="mt-8 bg-blue-50 p-5 rounded-lg border-l-4 border-blue-500">
          <h3 className="font-semibold text-blue-700 mb-2 flex items-center space-x-2">
            <span>🔎</span>
            <span>Rekomendasi AI</span>
          </h3>
          <p className="text-gray-700 text-sm mb-2">
            Berdasarkan analisis data sensor dalam 24 jam terakhir, sistem AI merekomendasikan:
          </p>
          <ul className="text-gray-700 text-sm list-disc pl-6 space-y-1">
            <li>Pertahankan suhu air pada range 25–28°C untuk hasil optimal</li>
            <li>Monitoring TDS setiap 2 jam untuk memastikan kualitas tetap stabil</li>
            <li>pH menunjukkan tren stabil, lanjutkan monitoring rutin</li>
          </ul>
        </div>
      </main>
    </div>
  );
}
