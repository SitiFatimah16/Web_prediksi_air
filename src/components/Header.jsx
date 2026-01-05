export default function Header() {
  return (
    <header className="flex justify-between items-center mb-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-800">Dashboard Monitoring</h2>
        <p className="text-gray-500">Monitoring kualitas air secara real-time</p>
      </div>
      <div className="flex items-center space-x-2">
        <span className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse"></span>
        <span className="text-sm font-medium text-green-600 bg-green-100 px-2 py-1 rounded-md">
          Terhubung
        </span>
      </div>
    </header>
  );
}
