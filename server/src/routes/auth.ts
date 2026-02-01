import express from 'express';
import { User } from '../models/Schemas';

const router = express.Router();

// System Login (Bypass Firebase for Seeded/Dev Users)
router.post('/system-login', async (req, res) => {
    try {
        const { email, password } = req.body;
        console.log('🔓 System Login attempt:', email);

        // Simple password check for dev/demo purposes (default: 'password123' or 'admin123')
        // In production, this would use proper hashing
        const isValidDevPassword = password === 'password123' || password === 'admin123' || password === '12345678';

        if (!isValidDevPassword) {
            return res.status(401).json({ error: 'Invalid password' });
        }

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({ error: 'User not found in system' });
        }

        console.log('✅ System Login successful for:', user.name, 'Role:', user.role);

        // Return user info directly
        res.json({
            user: {
                email: user.email,
                displayName: user.name,
                uid: 'system_' + user._id
            },
            role: user.role
        });

    } catch (error) {
        console.error("System Login Error:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
});

// Sync User Role
router.post('/sync', async (req, res) => {
    try {
        const { email, name } = req.body;
        console.log('\n========================================');
        console.log('🔄 /auth/sync called');
        console.log('📧 Email:', email);
        console.log('👤 Name:', name);

        // Verify token logic can be added here using firebase-admin for extra security

        let user = await User.findOne({ email });
        console.log('🔍 MongoDB query result:', user);

        if (!user) {
            console.log('❌ User NOT found in database!');
            console.log('🆕 Creating new user with CITIZEN role');
            // Create new user if not exists
            user = new User({
                email,
                name: name || 'Unknown',
                role: 'citizen' // Default role
            });
            await user.save();
            console.log('✅ New user created');
        } else {
            console.log('✅ User FOUND in database!');
            console.log('   Name:', user.name);
            console.log('   Role:', user.role);
        }

        console.log('📤 Returning role:', user.role);
        console.log('========================================\n');
        res.json({ role: user.role });
    } catch (error) {
        console.error("❌ Auth Sync Error:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
});

export default router;
