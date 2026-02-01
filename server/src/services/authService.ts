import admin from '../utils/firebase';
import { User } from '../models/Schemas';

export const authService = {
    verifyToken: async (token: string) => {
        try {
            return await admin.auth().verifyIdToken(token);
        } catch (error) {
            throw new Error('Invalid Token');
        }
    },

    syncUser: async (token: string) => {
        const decodedToken = await authService.verifyToken(token);
        const { email, name, uid } = decodedToken;

        if (!email) throw new Error('Email required in token');

        let user = await User.findOne({ email });

        if (!user) {
            // Create new user
            user = new User({
                email: email,
                name: name || 'User',
                role: 'citizen', // Default
                firebase_uid: uid,
                // generate a temp location code if needed, or leave empty
                location_code: 'temp-code'
            });
            await user.save();
        } else {
            // Update firebase_uid if it doesn't match (e.g., replacing seed placeholder with real UID)
            if (user.firebase_uid !== uid) {
                user.firebase_uid = uid;
                await user.save();
            }
        }

        return user;
    }
};
