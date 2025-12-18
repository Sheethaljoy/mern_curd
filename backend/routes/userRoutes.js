const express = require("express");
const User = require("../models/user");
const bcrypt = require("bcryptjs");

const router = express.Router();

// Register
router.post("/register", async (req, res) => {
    const { name, place, age, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({ name, place, age, password: hashedPassword });
    await user.save();
    res.json({ message: "User registered" });
});
// Update User
router.put("/:id", async (req, res) => {
    const { name, place, age } = req.body;
    const updated = await User.findByIdAndUpdate(
        req.params.id,
        { name, place, age },
        { new: true }
    );
    res.json(updated);
});

// Login
router.post("/login", async (req, res) => {
    const { name, password } = req.body;
    const user = await User.findOne({ name });
    if (!user) return res.status(400).json({ error: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ error: "Wrong password" });

    res.json({ message: "Login successful", user });
});

// Get all users
router.get("/", async (req, res) => {
    const users = await User.find();
    res.json(users);
});

// Update user
router.put("/:id", async (req, res) => {
    const { name, place, age } = req.body;
    const updated = await User.findByIdAndUpdate(req.params.id, { name, place, age }, { new: true });
    res.json(updated);
});

// Delete user
router.delete("/:id", async (req, res) => {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: "User deleted" });
});

module.exports = router;
