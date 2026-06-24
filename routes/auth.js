const express = require('express');
const router = express.Router();
const User = require('../models/User');

// Register Route
router.post('/register', async (req, res) => {
    try {
        const { name, email, password, role } = req.body;
        
        // Email yaerkenavae irukah-nu check panrom
        let userExists = await User.findOne({ email });
        if (userExists) return res.status(400).json({ message: "Email already registered!" });

        // Pudhu user-ai create panrom
        const newUser = new User({ name, email, password, role });
        await newUser.save();

        res.status(201).json({ message: "User registered successfully!" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;