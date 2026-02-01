import { Request, Response, NextFunction } from 'express';
import { userService } from '../services/userService';
import { auditService } from '../services/auditService';

export const getUsers = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const users = await userService.getAllUsers();
        res.json(users);
    } catch (error) {
        next(error);
    }
};

export const getUserByEmail = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { email } = req.params;
        const user = await userService.getUserByEmail(email);

        if (!user) {
            res.status(404).json({ message: 'User not found' });
            return;
        }

        res.json(user);
    } catch (error) {
        next(error);
    }
};

export const updateUserRole = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params;
        const { role } = req.body;

        // In real app, check if requester is admin
        const adminId = "ADMIN_ID";

        const user = await userService.updateUserRole(id, role);
        if (!user) {
            res.status(404).json({ message: 'User not found' });
            return;
        }

        const ip = req.headers['x-forwarded-for'] as string || req.socket.remoteAddress;
        await auditService.logAction('UPDATE_ROLE', adminId, 'admin', { targetUser: id, newRole: role }, ip);

        res.json(user);
    } catch (error) {
        next(error);
    }
};
