import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

function Login() {

  const [user, setUser] = useState({
    email: "",
    password: ""
  });

  const navigate = useNavigate();


  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value
    });
  };


  const handleLogin = async (e) => {
    e.preventDefault();

    try {

      const response = await axios.post(
        "http://localhost:5000/login",
        user
      );


      localStorage.setItem(
        "token",
        response.data.token
      );


      if(response.data.user){
        localStorage.setItem(
          "user",
          JSON.stringify(response.data.user)
        );
      }


      toast.success("Login successful!");


      navigate("/dashboard");


    } catch(error){

      toast.error(
        error.response?.data?.message || "Login failed"
      );

    }

  };


  return (

    <div className="min-h-screen bg-slate-900 flex items-center justify-center">


      <div className="bg-slate-800 border border-slate-700 
      rounded-2xl shadow-xl p-8 w-full max-w-md">


        <div className="text-center mb-8">


          <h1 className="text-4xl font-bold text-white">
            ☁️ CloudVault
          </h1>


          <p className="text-slate-400 mt-2">
            Secure cloud file management
          </p>


        </div>



        <form onSubmit={handleLogin}
        className="space-y-5">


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
              w-full mt-2
              bg-slate-700
              text-white
              border border-slate-600
              rounded-xl
              px-4 py-3
              focus:outline-none
              focus:ring-2
              focus:ring-blue-500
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
              placeholder="Enter your password"
              onChange={handleChange}
              className="
              w-full mt-2
              bg-slate-700
              text-white
              border border-slate-600
              rounded-xl
              px-4 py-3
              focus:outline-none
              focus:ring-2
              focus:ring-blue-500
              "
            />

          </div>



          <button
            type="submit"
            className="
            w-full
            bg-blue-600
            hover:bg-blue-700
            text-white
            font-semibold
            py-3
            rounded-xl
            transition
            "
          >
            Login
          </button>


        </form>



        <p className="text-center text-slate-400 mt-6">

          New user?

          <span
            onClick={() => navigate("/register")}
            className="
            text-blue-400
            cursor-pointer
            ml-2
            hover:underline
            "
          >
            Create account
          </span>

        </p>


      </div>


    </div>

  );
}


export default Login;