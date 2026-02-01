import { Grievance } from '../models/Schemas';
import { runAgentWorkflow } from './agent/workflow'; // Ensure this path is correct based on existing structure or move it

export const grievanceService = {
    createGrievance: async (data: any, imagePath: string) => {
        const grievance = new Grievance({
            ...data,
            image_url: imagePath,
            status: 'Logged'
        });
        await grievance.save();

        // Trigger Agent Workflow Asynchronously
        // Convert to string to avoid type issues if needed
        runAgentWorkflow((grievance._id as any).toString());

        return grievance;
    },

    getGrievanceById: async (id: string) => {
        return await Grievance.findById(id);
    },

    getGrievances: async (query: any) => {
        // Build mongo query from filters
        let dbQuery: any = {};
        if (query.status) dbQuery.status = query.status;
        if (query.district) dbQuery.district = query.district;
        if (query.mandal) dbQuery.mandal = query.mandal;
        if (query.village) dbQuery.village = query.village;

        // Role based logic handled by caller or passed in query

        return await Grievance.find(dbQuery).sort({ createdAt: -1 });
    },

    updateGrievanceStatus: async (id: string, status: string) => {
        return await Grievance.findByIdAndUpdate(id, { status }, { new: true });
    }
};
