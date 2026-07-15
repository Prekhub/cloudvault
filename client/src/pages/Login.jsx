import { useState } from "react";
import axios from "axios";

function Login() {

    const [user, setUser] = useState({
        email: "",
        password: ""
    });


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

            alert("Login successful!");

        } catch (error) {

            alert(error.response.data.message);

        }
    };


    return (
        <div>

            <h1>CloudVault Login</h1>

            <form onSubmit={handleLogin}>

                <input
                    name="email"
                    placeholder="Email"
                    onChange={handleChange}
                />

                <input
                    name="password"
                    type="password"
                    placeholder="Password"
                    onChange={handleChange}
                />

                <button type="submit">
                    Login
                </button>

            </form>

        </div>
    );
}

export default Login;