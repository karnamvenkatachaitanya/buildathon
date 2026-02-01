import mongoose from 'mongoose';
import { User } from './models/Schemas';
import dotenv from 'dotenv';

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/revenue_resq_db';

async function listUsers() {
    try {
        await mongoose.connect(MONGO_URI);
        console.log('\n🔍 VERIFYING ALL USERS IN DATABASE:');
        console.log('==================================================');

        const users = await User.find({});

        const rolesFound = new Set();

        users.forEach(u => {
            console.log(`📧 ${u.email.padEnd(30)} → 🔑 Role: ${u.role.toUpperCase()}`);
            rolesFound.add(u.role);
        });

        console.log('==================================================');
        console.log('✅ Roles present in DB:', Array.from(rolesFound).join(', '));

        await mongoose.disconnect();
        process.exit(0);
    } catch (error) {
        console.error('❌ Error:', error);
        process.exit(1);
    }
}

listUsers();
