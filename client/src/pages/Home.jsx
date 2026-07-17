import { useNavigate } from "react-router-dom";

function Home() {

  const navigate = useNavigate();


  return (

    <div className="min-h-screen bg-slate-900 flex items-center justify-center">


      <div className="text-center max-w-2xl px-6">


        <h1 className="text-6xl font-bold text-white">
          ☁️ CloudVault
        </h1>


        <p className="text-slate-400 text-xl mt-6">
          Securely store, manage and access your files anywhere.
        </p>


        <div className="mt-10 flex justify-center gap-5">


          <button
            onClick={() => navigate("/register")}
            className="
            bg-blue-600
            hover:bg-blue-700
            text-white
            px-8
            py-3
            rounded-xl
            font-semibold
            "
          >
            Get Started
          </button>



          <button
            onClick={() => navigate("/login")}
            className="
            border
            border-slate-600
            text-white
            px-8
            py-3
            rounded-xl
            hover:bg-slate-800
            "
          >
            Login
          </button>


        </div>


        <div className="mt-16 grid grid-cols-3 gap-5">


          <div className="bg-slate-800 p-5 rounded-xl">
            <p className="text-3xl">🔒</p>
            <p className="text-white mt-2">
              Secure
            </p>
          </div>


          <div className="bg-slate-800 p-5 rounded-xl">
            <p className="text-3xl">☁️</p>
            <p className="text-white mt-2">
              Cloud Storage
            </p>
          </div>


          <div className="bg-slate-800 p-5 rounded-xl">
            <p className="text-3xl">⚡</p>
            <p className="text-white mt-2">
              Fast Access
            </p>
          </div>


        </div>


      </div>


    </div>

  );
}


export default Home;