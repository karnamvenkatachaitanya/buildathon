import { Request, Response } from 'express';
import { auditService } from '../services/auditService';

export const getAuditLogs = async (req: Request, res: Response) => {
    try {
        const logs = await auditService.getLogs(100); // Fetch last 100 logs
        res.json(logs);
    } catch (error) {
        console.error("Error fetching audit logs:", error);
        res.status(500).json({ message: "Failed to fetch audit logs" });
    }
};
