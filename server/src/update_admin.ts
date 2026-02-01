import mongoose from 'mongoose';
import { User } from './models/Schemas';
import dotenv from 'dotenv';

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/revenue_resq_db';

async function updateAdminRole() {
    try {
        await mongoose.connect(MONGO_URI);
        console.log('✅ Connected to MongoDB');

        const email = '23kb1a3037@nbkrist.org';

        // Find the user
        const user = await User.findOne({ email });

        if (user) {
            console.log(`Found user: ${user.name} - Current role: ${user.role}`);

            // Update role to admin
            user.role = 'admin';
            await user.save();

            console.log(`✅ Updated ${email} role to: admin`);
        } else {
            console.log(`❌ User ${email} not found in database`);
        }

        await mongoose.disconnect();
        console.log('✅ Disconnected from MongoDB');
        process.exit(0);
    } catch (error) {
        console.error('❌ Error:', error);
        process.exit(1);
    }
}

updateAdminRole();
