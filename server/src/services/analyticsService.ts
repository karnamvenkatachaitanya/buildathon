import { Grievance } from '../models/Schemas';

export const analyticsService = {
    getStats: async () => {
        const totalGrievances = await Grievance.countDocuments();
        const pendingGrievances = await Grievance.countDocuments({ status: 'Logged' });
        const resolvedGrievances = await Grievance.countDocuments({ status: 'MRO_Approved' });

        return {
            totalGrievances,
            pendingGrievances,
            resolvedGrievances,
            avgResolutionTime: "48h" // Mock
        };
    },

    getMandalPerformance: async () => {
        // Mock data from original app.ts
        return [
            { id: 1, name: "Kankipadu", score: 92, status: "Excellent" },
            { id: 2, name: "Penamaluru", score: 85, status: "Good" },
            { id: 3, name: "Gannavaram", score: 78, status: "Average" },
            { id: 4, name: "Vijayawada Rory", score: 65, status: "Critical" },
        ];
    },

    getCriticalAlerts: async () => {
        // Logic: specific critical definition
        return await Grievance.find({ category: 'Land Dispute', status: 'Logged' }).limit(5);
    }
};
