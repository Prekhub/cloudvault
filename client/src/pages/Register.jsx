import { useState } from "react";
import axios from "axios";

function Register() {

    const [user, setUser] = useState({
        name: "",
        email: "",
        password: ""
    });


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

            alert(response.data.message);

        } catch (error) {
            alert(error.response.data.message);
        }
    };


    return (
        <div>
            <h1>CloudVault Register</h1>

            <form onSubmit={handleRegister}>

                <input
                    name="name"
                    placeholder="Name"
                    onChange={handleChange}
                />

                <input
                    name="email"
                    placeholder="Email"
                    onChange={handleChange}
                />

                <input
                    name="password"
                    placeholder="Password"
                    type="password"
                    onChange={handleChange}
                />

                <button type="submit">
                    Register
                </button>

            </form>
        </div>
    );
}

export default Register;