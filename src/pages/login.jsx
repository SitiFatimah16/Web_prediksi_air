import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    if (username === "admin" && password === "admin") {
      alert("Login berhasil ✅");
      localStorage.setItem("loggedIn", true);
      navigate("/dashboard");
    } else {
      setError("Username atau password salah!");
    }
  };

  const handleRegister = () => {
    alert("Fitur daftar belum aktif. Akan terhubung ke Firebase nanti 🔐");
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-gradient-to-b from-sky-400 via-blue-500 to-blue-700 overflow-hidden">
      {/* 🔵 Background wave shape */}
      <svg
        className="absolute bottom-0 left-0 w-full"
        viewBox="0 0 1440 320"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          fill="#ffffff"
          fillOpacity="1"
          d="M0,192L60,170.7C120,149,240,107,360,96C480,85,600,107,720,128C840,149,960,171,1080,165.3C1200,160,1320,128,1380,112L1440,96L1440,320L1380,320C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320C240,320,120,320,60,320L0,320Z"
        ></path>
      </svg>

      {/* 🧱 Login card */}
      <div className="relative bg-white/90 backdrop-blur-md shadow-2xl rounded-2xl p-8 w-full max-w-md z-10">
        <div className="text-center mb-6">
          <div className="flex justify-center mb-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 64 64"
              className="w-14 h-14 text-blue-500"
              fill="currentColor"
            >
              <path d="M32,4C18,4,8,16,8,28c0,13.25,24,32,24,32s24-18.75,24-32C56,16,46,4,32,4z M32,38c-5.523,0-10-4.477-10-10  s4.477-10,10-10s10,4.477,10,10S37.523,38,32,38z" />
            </svg>
          </div>
          <h1 className="text-3xl font-extrabold text-blue-600">SMART WASTEWATER MONITORING SYSTEM</h1>
          <p className="text-gray-500 text-sm mt-1">
            Monitoring Kualitas Air Berbasis IoT & AI
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Username
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="admin"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="admin"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
          >
            Login
          </button>
        </form>

        {error && (
          <p className="text-red-500 text-center mt-3 text-sm">{error}</p>
        )}

        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600">
            Belum punya akun?{" "}
            <button
              onClick={handleRegister}
              className="text-blue-600 hover:underline font-medium"
            >
              Daftar
            </button>
          </p>
        </div>

        <div className="mt-6 text-center text-gray-400 text-xs">
          &copy; 2025 Kelompok 39 - Prediksi Kualitas Air
        </div>
      </div>
    </div>
  );
}
