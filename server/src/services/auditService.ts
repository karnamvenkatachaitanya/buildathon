import { AuditLog } from '../models/Schemas';

export const auditService = {
    logAction: async (action: string, userId: string, role: string, details: any, ip?: string) => {
        try {
            const log = new AuditLog({
                action,
                performed_by: userId,
                role,
                details,
                ip_address: ip
            });
            await log.save();
        } catch (error) {
            console.error("Audit Log Failure:", error);
            // Non-blocking: don't crash the request if logging fails, but maybe alert admin
        }
    },

    getLogs: async (limit = 50) => {
        return await AuditLog.find().sort({ timestamp: -1 }).limit(limit);
    },

    // Example: get logs for a specific user or action
    getLogsByUser: async (userId: string) => {
        return await AuditLog.find({ performed_by: userId }).sort({ timestamp: -1 });
    }
};
