import { Request, Response, NextFunction } from 'express';
import { authService } from '../services/authService';
import { auditService } from '../services/auditService';

export const login = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { token } = req.body;
        if (!token) {
            res.status(400).json({ message: 'Token is required' });
            return;
        }

        const user = await authService.syncUser(token);

        // Log Login Action
        const ip = req.headers['x-forwarded-for'] as string || req.socket.remoteAddress;
        await auditService.logAction('LOGIN', (user as any)._id, user.role, { email: user.email }, ip);

        res.json({ user });
    } catch (error) {
        res.status(401).json({ message: 'Authentication Failed' });
    }
};

export const syncUser = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { email, name } = req.body;

        console.log('\n========================================');
        console.log('🔄 /auth/sync called');
        console.log('📧 Email:', email);
        console.log('👤 Name:', name);

        if (!email) {
            res.status(400).json({ message: 'Email is required' });
            return;
        }

        // Import User model
        const { User } = require('../models/Schemas');

        // Find or create user
        let user = await User.findOne({ email });
        console.log('🔍 MongoDB query result:', user);

        if (!user) {
            console.log('❌ User NOT found in database!');
            console.log('🆕 Creating new user with CITIZEN role');
            user = new User({
                email,
                name: name || 'Unknown',
                role: 'citizen'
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

        // Audit Log for Sync/Login
        const ip = req.headers['x-forwarded-for'] as string || req.socket.remoteAddress;
        await auditService.logAction('LOGIN_SYNC', (user as any)._id, user.role, { email, name }, ip);

        res.json({ role: user.role, user });
    } catch (error) {
        console.error("❌ Sync Error Details:", error);
        res.status(500).json({ message: 'Sync Failed' });
    }
};
