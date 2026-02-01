import { Request, Response, NextFunction } from 'express';
import { analyticsService } from '../services/analyticsService';

export const getAnalytics = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const stats = await analyticsService.getStats();
        const mandalPerformance = await analyticsService.getMandalPerformance();
        const criticalAlerts = await analyticsService.getCriticalAlerts();

        res.json({ stats, mandalPerformance, criticalAlerts });
    } catch (error) {
        next(error);
    }
};
