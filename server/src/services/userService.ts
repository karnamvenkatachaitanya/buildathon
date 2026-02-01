import { User } from '../models/Schemas';

export const userService = {
    getAllUsers: async () => {
        return await User.find().sort({ name: 1 });
    },

    getUserById: async (id: string) => {
        return await User.findById(id);
    },

    getUserByEmail: async (email: string) => {
        return await User.findOne({ email });
    },

    createUser: async (userData: any) => {
        const user = new User(userData);
        return await user.save();
    },

    updateUserRole: async (id: string, role: string) => {
        return await User.findByIdAndUpdate(id, { role }, { new: true });
    }
};
