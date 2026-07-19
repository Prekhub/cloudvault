import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function Register() {
  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:5000/register",
        user
      );

      toast.success(
        response.data.message || "Registration successful!"
      );

      setTimeout(() => {
        navigate("/login");
      }, 1500);
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Registration failed"
      );
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 flex">

      {/* Background Glow */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-blue-600/20 rounded-full blur-3xl"></div>

      <div className="absolute bottom-20 right-20 w-72 h-72 bg-cyan-500/20 rounded-full blur-3xl"></div>

      {/* LEFT SIDE */}

      <div className="hidden lg:flex w-1/2 items-center justify-center relative z-10 px-16">

        <div>

          <h1 className="text-6xl font-extrabold text-white">
            Cloud
            <span className="text-blue-500">
              Vault
            </span>
          </h1>

          <p className="text-slate-300 mt-8 text-xl leading-9">
            Create your secure workspace and
            access your files from anywhere.
          </p>

          <div className="mt-12 space-y-6">

            <div className="flex gap-4">

              <div className="text-3xl">
                🔒
              </div>

              <div>

                <h3 className="text-white font-semibold">
                  Secure Authentication
                </h3>

                <p className="text-slate-400">
                  Your account is protected using JWT.
                </p>

              </div>

            </div>

            <div className="flex gap-4">

              <div className="text-3xl">
                ☁️
              </div>

              <div>

                <h3 className="text-white font-semibold">
                  Cloud Storage
                </h3>

                <p className="text-slate-400">
                  Store files safely in one place.
                </p>

              </div>

            </div>

            <div className="flex gap-4">

              <div className="text-3xl">
                ⚡
              </div>

              <div>

                <h3 className="text-white font-semibold">
                  Fast Access
                </h3>

                <p className="text-slate-400">
                  Upload and download instantly.
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>

      {/* RIGHT SIDE */}

      <div className="w-full lg:w-1/2 flex justify-center items-center relative z-10">

        <div className="bg-slate-800/80 backdrop-blur-xl border border-slate-700 rounded-3xl shadow-2xl p-10 w-full max-w-md">

          <div className="text-center mb-8">

            <h2 className="text-4xl font-bold text-white">
              Create Account
            </h2>

            <p className="text-slate-400 mt-3">
              Start storing your files securely
            </p>

          </div>

          <form
            onSubmit={handleRegister}
            className="space-y-5"
          >

            <div>

              <label className="text-slate-300">
                Name
              </label>

              <input
                name="name"
                placeholder="Enter your name"
                onChange={handleChange}
                className="
                w-full
                mt-2
                bg-slate-900/60
                text-white
                border
                border-slate-600
                rounded-xl
                px-4
                py-3
                placeholder:text-slate-500
                focus:outline-none
                focus:ring-2
                focus:ring-blue-500
                transition
                "
              />

            </div>

            <div>

              <label className="text-slate-300">
                Email
              </label>

              <input
                name="email"
                type="email"
                placeholder="Enter your email"
                onChange={handleChange}
                className="
                w-full
                mt-2
                bg-slate-900/60
                text-white
                border
                border-slate-600
                rounded-xl
                px-4
                py-3
                placeholder:text-slate-500
                focus:outline-none
                focus:ring-2
                focus:ring-blue-500
                transition
                "
              />

            </div>

            <div>

              <label className="text-slate-300">
                Password
              </label>

              <input
                name="password"
                type="password"
                placeholder="Create password"
                onChange={handleChange}
                className="
                w-full
                mt-2
                bg-slate-900/60
                text-white
                border
                border-slate-600
                rounded-xl
                px-4
                py-3
                placeholder:text-slate-500
                focus:outline-none
                focus:ring-2
                focus:ring-blue-500
                transition
                "
              />

            </div>

            <button
              type="submit"
              className="
              w-full
              bg-blue-600
              hover:bg-blue-700
              hover:scale-[1.02]
              transition-all
              duration-300
              text-white
              font-semibold
              py-3
              rounded-xl
              shadow-lg
              shadow-blue-600/30
              "
            >
              Create Account
            </button>

          </form>

          <p className="text-center text-slate-400 mt-6">

            Already have an account?

            <span
              onClick={() => navigate("/login")}
              className="
              ml-2
              text-blue-400
              cursor-pointer
              hover:underline
              "
            >
              Login
            </span>

          </p>

        </div>

      </div>

    </div>
  );
}

export default Register;