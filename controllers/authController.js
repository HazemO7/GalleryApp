const User = require("../models/User");

// Register a new user
const registerUserController = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        // Check if the user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "User already exists" });
        };
        // Create a new user
        const newUser = new User({ name, email, password });
        await newUser.save();
        res.status(201).json({ message: "User registered successfully", user: newUser });
    } catch (error) {
        console.error("Error registering user:", error);
        res.status(500).json({ message: "Internal server error" });
    };
};



// Login user
const loginUserController = async (req, res) => {
    try {
        const { email, password } = req.body;
        // Check if the user exists
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: "Invalid email or password" });
        } else if (user.password !== password) {
            return res.status(400).json({ message: "Invalid email or password" });
        }
        res.status(200).json({ message: "User logged in successfully", user });
    } catch (error) {
        console.error("Error logging in user:", error);
        res.status(500).json({ message: "Internal server error" });
    };
}   

module.exports = { registerUserController, loginUserController };