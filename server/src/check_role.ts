import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { User } from './models/Schemas';

dotenv.config();

const checkRole = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/revenueresq');

        const email = "rdo@revenue.gov.in";
        const user = await User.findOne({ email });

        if (user) {
            console.log("\nFound User in MongoDB:");
            console.log("------------------------------------------------");
            console.log(`Email:   ${user.email}`);
            console.log(`Role:    ${user.role.toUpperCase()}  <--- HERE is the role`);
            console.log(`Unit:    ${user.location_code}`);
            console.log("------------------------------------------------");
            console.log("This database record is what gives the user their permissions.");
        } else {
            console.log(`User ${email} not found in MongoDB.`);
        }
        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

checkRole();
