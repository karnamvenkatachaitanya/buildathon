import { Request, Response } from 'express';
import { User, AuditLog } from '../models/Schemas';
import mongoose from 'mongoose';

export const adminController = {
    getDashboardStats: async (req: Request, res: Response) => {
        try {
            const totalUsers = await User.countDocuments();
            const activeOfficials = await User.countDocuments({ role: { $in: ['VRO', 'MRO', 'RDO', 'District_Collector', 'Admin'] } });

            // Mocking system metrics for now as they require server-level access
            const uptime = process.uptime();
            const uptimeString = formatUptime(uptime);

            // In a real scenario, we'd query db.stats()
            const dbSize = "42 MB";

            res.json({
                totalUsers,
                activeOfficials,
                uptime: uptimeString,
                dbSize
            });
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: "Server Error" });
        }
    }
};

function formatUptime(seconds: number) {
    const d = Math.floor(seconds / (3600 * 24));
    const h = Math.floor(seconds % (3600 * 24) / 3600);
    const m = Math.floor(seconds % 3600 / 60);

    if (d > 0) return `${d}d ${h}h`;
    if (h > 0) return `${h}h ${m}m`;
    return `${m}m`;
}
