import User, { findOne } from '../models/User';
import { sign } from 'jsonwebtoken';
import { compare } from 'bcryptjs';

// Register a new user (Admin/Agent)
export async function register(req, res) {
    try {
        const { username, password, role } = req.body;
        
        // Check if user exists
        let user = await findOne({ username });
        if (user) return res.status(400).json({ message: "User already exists" });

        // Create user (password is hashed in the User Model middleware)
        user = new User({ username, password_hash: password, role });
        await user.save();

        res.status(201).json({ message: "User registered successfully" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

// Login user and return JWT
export async function login(req, res) {
    try {
        const { username, password } = req.body;

        // Find user
        const user = await findOne({ username });
        if (!user) return res.status(400).json({ message: "Invalid Credentials" });

        // Check password
        const isMatch = await compare(password, user.password_hash);
        if (!isMatch) return res.status(400).json({ message: "Invalid Credentials" });

        // Create JWT Token
        const token = sign(
            { id: user._id, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        );

        res.json({
            token,
            user: { id: user._id, username: user.username, role: user.role }
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}