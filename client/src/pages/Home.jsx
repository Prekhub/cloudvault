import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 flex items-center justify-center">

      {/* Background Glows */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-blue-600/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-cyan-500/20 rounded-full blur-3xl"></div>
      <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>

      {/* Navbar */}
      <nav className="absolute top-0 left-0 w-full flex justify-between items-center px-10 py-6 z-20">

        <h1 className="text-2xl font-bold text-white">
          ☁️ CloudVault
        </h1>

        <div className="flex gap-4">

          <button
            onClick={() => navigate("/login")}
            className="text-slate-300 hover:text-white transition"
          >
            Login
          </button>

          <button
            onClick={() => navigate("/register")}
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg transition"
          >
            Get Started
          </button>

        </div>

      </nav>

      {/* Hero */}
      <div className="relative z-10 text-center max-w-4xl px-6">

        <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 text-blue-300 px-5 py-2 rounded-full mb-8">
          <span>🚀</span>
          <span className="text-sm font-medium">
            Secure Cloud Storage Platform
          </span>
        </div>

        <h1 className="text-7xl md:text-8xl font-extrabold text-white leading-tight">
          Cloud
          <span className="text-blue-500">Vault</span>
        </h1>

        <p className="text-slate-300 text-xl mt-8 leading-9 max-w-3xl mx-auto">
          Store, organize and access your important documents securely from anywhere.
          <br />
          
        </p>

        {/* Buttons */}
        <div className="mt-10 flex justify-center gap-5">

          <button
            onClick={() => navigate("/register")}
            className="bg-blue-600 hover:bg-blue-700 hover:scale-105 transition-all duration-300 text-white px-8 py-4 rounded-xl font-semibold shadow-lg shadow-blue-600/30"
          >
            Get Started
          </button>

          <button
            onClick={() => navigate("/login")}
            className="border border-slate-600 text-white px-8 py-4 rounded-xl hover:bg-slate-800 hover:scale-105 transition-all duration-300"
          >
            Login
          </button>

        </div>

        {/* Tech Stack */}
        <div className="mt-12">

          <p className="text-slate-500 uppercase tracking-widest text-sm">
            Built With
          </p>

          <div className="flex justify-center gap-8 mt-6 text-slate-400 font-semibold">

            <span>⚛ React</span>
            <span>🟢 Node.js</span>
            <span>🛢 MySQL</span>
            <span>🔐 JWT</span>

          </div>

        </div>

        {/* Features */}
        <div className="mt-16 grid md:grid-cols-3 gap-6">

          <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 hover:border-blue-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-blue-500/20 transition-all duration-300">

            <p className="text-4xl">🔒</p>

            <h3 className="text-white text-lg font-semibold mt-3">
              Secure Login
            </h3>

            <p className="text-slate-400 text-sm mt-2">
              JWT authentication protects every user account.
            </p>

          </div>

          <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 hover:border-blue-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-blue-500/20 transition-all duration-300">

            <p className="text-4xl">☁️</p>

            <h3 className="text-white text-lg font-semibold mt-3">
              Cloud Storage
            </h3>

            <p className="text-slate-400 text-sm mt-2">
              Upload, organize and manage your files securely.
            </p>

          </div>

          <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 hover:border-blue-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-blue-500/20 transition-all duration-300">

            <p className="text-4xl">⚡</p>

            <h3 className="text-white text-lg font-semibold mt-3">
              Fast Access
            </h3>

            <p className="text-slate-400 text-sm mt-2">
              Download and manage your documents instantly.
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Home;