function Navbar({ userName, onLogout }) {
  return (
    <nav className="sticky top-0 z-50 bg-slate-900/80 backdrop-blur-lg border-b border-slate-800">

      <div className="max-w-7xl mx-auto px-8 py-4 flex items-center justify-between">

        {/* Logo */}

        <div className="flex items-center gap-3">

          <div className="w-11 h-11 rounded-xl bg-blue-600 flex items-center justify-center text-xl shadow-lg shadow-blue-600/30">
            ☁️
          </div>

          <div>

            <h1 className="text-2xl font-bold text-white">
              Cloud
              <span className="text-blue-500">
                Vault
              </span>
            </h1>

            <p className="text-slate-400 text-sm">
              Secure File Management
            </p>

          </div>

        </div>

        {/* Right Side */}

        <div className="flex items-center gap-5">

          <div className="text-right">

            <p className="text-slate-400 text-sm">
              Welcome back
            </p>

            <h3 className="text-white font-semibold">
              {userName}
            </h3>

          </div>

          {/* Avatar */}

          <div className="w-11 h-11 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold uppercase shadow-lg shadow-blue-600/30">

            {userName?.charAt(0)}

          </div>

          {/* Logout */}

          <button
            onClick={onLogout}
            className="
            bg-red-600
            hover:bg-red-700
            text-white
            px-5
            py-2.5
            rounded-xl
            transition-all
            duration-300
            hover:scale-105
            "
          >
            Logout
          </button>

        </div>

      </div>

    </nav>
  );
}

export default Navbar;