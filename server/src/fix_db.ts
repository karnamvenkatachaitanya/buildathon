import mongoose from 'mongoose';
import { User } from './models/Schemas';
import dotenv from 'dotenv';

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/revenue_resq_db';

async function fixDatabase() {
    try {
        await mongoose.connect(MONGO_URI);
        console.log('✅ Connected to MongoDB\n');

        // Delete ALL users
        const deleteResult = await User.deleteMany({});
        console.log(`🗑️ Deleted ${deleteResult.deletedCount} users\n`);

        // Recreate the correct users
        const users = [
            { firebase_uid: "uid_new_admin", email: "23kb1a3037@nbkrist.org", name: "Requested Admin", role: "admin" },
            { firebase_uid: "uid_rdo_official", email: "rdo@revenue.gov.in", name: "Official RDO", role: "rdo", location_code: "Krishna-Vijayawada" },
            { firebase_uid: "uid_mro_official", email: "mro@revenue.gov.in", name: "Official MRO", role: "mro", location_code: "Krishna-Kankipadu" },
            { firebase_uid: "uid_vro_official", email: "vro@revenue.gov.in", name: "Official VRO", role: "vro", location_code: "Krishna-Kankipadu-Kankipadu" },
            { firebase_uid: "uid_admin", email: "admin@expert.gov.in", name: "System Admin", role: "admin" },
            { firebase_uid: "uid_collector_official", email: "collector@revenue.gov.in", name: "District Collector", role: "admin", location_code: "Krishna" },
            { firebase_uid: "uid_user_gmail", email: "user@gmail.com", name: "Standard User", role: "citizen" },
        ];

        for (const userData of users) {
            const user = new User(userData);
            await user.save();
            console.log(`✅ Created: ${userData.email} → Role: ${userData.role}`);
        }

        console.log('\n✅ Database fixed! All users have correct roles.');

        await mongoose.disconnect();
        console.log('✅ Disconnected from MongoDB');
        process.exit(0);
    } catch (error) {
        console.error('❌ Error:', error);
        process.exit(1);
    }
}

fixDatabase();
