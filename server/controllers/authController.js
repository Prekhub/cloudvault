const jwt = require("jsonwebtoken");
const db = require("../config/db");
const bcrypt = require("bcryptjs");

const register = (req, res) => {
    const { name, email, password } = req.body;

    // Check required fields
    if (!name || !email || !password) {
        return res.status(400).json({
            message: "All fields are required."
        });
    }

    // Check if email already exists
    const checkQuery = "SELECT * FROM users WHERE email = ?";

    db.query(checkQuery, [email], async (err, results) => {
        if (err) {
            return res.status(500).json({
                message: "Database error",
                error: err.message
            });
        }

        if (results.length > 0) {
            return res.status(400).json({
                message: "Email already exists."
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Insert new user
        const insertQuery =
            "INSERT INTO users (name, email, password) VALUES (?, ?, ?)";

        db.query(
            insertQuery,
            [name, email, hashedPassword],
            (err, result) => {
                if (err) {
                    return res.status(500).json({
                        message: "Registration failed",
                        error: err.message
                    });
                }

                res.status(201).json({
                    message: "User registered successfully!",
                    userId: result.insertId
                });
            }
        );
    });
};

const login = (req, res) => {

    const { email, password } = req.body;

    // Check fields
    if (!email || !password) {
        return res.status(400).json({
            message: "Email and password are required."
        });
    }

    // Find user by email
    const query = "SELECT * FROM users WHERE email = ?";

    db.query(query, [email], async (err, results) => {

        if (err) {
            return res.status(500).json({
                message: "Database error",
                error: err.message
            });
        }

        // User not found
        if (results.length === 0) {
            return res.status(404).json({
                message: "User not found."
            });
        }

        const user = results[0];

        // Compare password
        const isPasswordCorrect = await bcrypt.compare(
            password,
            user.password
        );

        if (!isPasswordCorrect) {
            return res.status(401).json({
                message: "Invalid password."
            });
        }

        const token = jwt.sign(
    {
        id: user.id,
        email: user.email
    },
    process.env.JWT_SECRET,
    {
        expiresIn: "1h"
    }
);

res.json({
    message: "Login successful!",
    token,
    user: {
        id: user.id,
        name: user.name,
        email: user.email
    }
});

    });
};

module.exports = { register, login };