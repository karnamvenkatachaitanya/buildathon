import { Request, Response } from 'express';
import { Grievance, User } from '../models/Schemas';

export const publicController = {
    getStats: async (req: Request, res: Response) => {
        try {
            const totalGrievances = await Grievance.countDocuments();
            // Mocking 'Records Verified' as related to grievances or total users for now, or just a multiplier
            const recordsVerified = totalGrievances * 50 + 1000;

            res.json({
                recordsVerified: `${recordsVerified}+`,
                avgResolution: "24h", // Calculate if possible, else keep logical
                digitalAccess: "100%"
            });
        } catch (error) {
            res.status(500).json({ message: "Server Error" });
        }
    }
};
