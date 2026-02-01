import mongoose from 'mongoose';
import { User } from './models/Schemas';
import dotenv from 'dotenv';

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/revenue_resq_db';

async function checkDuplicates() {
    try {
        await mongoose.connect(MONGO_URI);
        console.log('✅ Connected to MongoDB');

        const email = '23kb1a3037@nbkrist.org';

        // Find ALL users with this email
        const users = await User.find({ email });

        console.log(`Found ${users.length} user(s) with email ${email}:`);

        users.forEach((user, index) => {
            console.log(`User ${index + 1}:`, {
                _id: user._id,
                name: user.name,
                role: user.role,
                email: user.email
            });
        });

        // If multiple users, keep only the admin one
        if (users.length > 1) {
            console.log('\n⚠️ Found duplicates! Removing non-admin users...');

            for (const user of users) {
                if (user.role !== 'admin') {
                    console.log(`🗑️ Deleting user: ${user.name} (${user.role})`);
                    await User.deleteOne({ _id: user._id });
                }
            }

            console.log('✅ Cleanup complete!');
        }

        await mongoose.disconnect();
        console.log('✅ Disconnected from MongoDB');
        process.exit(0);
    } catch (error) {
        console.error('❌ Error:', error);
        process.exit(1);
    }
}

checkDuplicates();
