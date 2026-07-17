function Navbar({ userName, onLogout }) {
  return (
    <nav className="bg-slate-800 border-b border-slate-700 shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        <div className="flex items-center gap-3">
          <span className="text-3xl">☁️</span>

          <div>
            <h1 className="text-white text-2xl font-bold">
              CloudVault
            </h1>

            <p className="text-slate-400 text-sm">
              Secure Cloud Storage
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4">

          <p className="text-slate-300">
            Welcome, <span className="font-semibold">{userName}</span>
          </p>

          <button
            onClick={onLogout}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition"
          >
            Logout
          </button>

        </div>

      </div>
    </nav>
  );
}

export default Navbar;