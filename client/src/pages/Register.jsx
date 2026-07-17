import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function Register() {

  const [user, setUser] = useState({
    name: "",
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


    } catch(error){

      toast.error(
        error.response?.data?.message || "Registration failed"
      );

    }

  };


  return (

    <div className="min-h-screen bg-slate-900 flex items-center justify-center">


      <div className="
      bg-slate-800
      border border-slate-700
      rounded-2xl
      shadow-xl
      p-8
      w-full
      max-w-md
      ">


        <div className="text-center mb-8">

          <h1 className="text-4xl font-bold text-white">
            ☁️ CloudVault
          </h1>

          <p className="text-slate-400 mt-2">
            Create your secure account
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
              placeholder="Create password"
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
            Create Account
          </button>


        </form>



        <p className="text-center text-slate-400 mt-6">

          Already have an account?

          <span
            onClick={() => navigate("/login")}
            className="
            text-blue-400
            cursor-pointer
            ml-2
            hover:underline
            "
          >
            Login
          </span>

        </p>


      </div>


    </div>

  );
}


export default Register;