import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { User, Record, Grievance, AuditLog } from './models/Schemas';
import admin from './utils/firebase';

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/revenueresq';

// --- DATA ---
const DISTRICT = "Krishna";
const MANDALS = ["Kankipadu", "Penamaluru"];
const VILLAGES_K = ["Kankipadu", "Gosala"];
const VILLAGES_P = ["Penamaluru", "Poranki"];

// Mock Users (Firebase UIDs will be replaced dynamically)
const USERS = [
    { firebase_uid: "uid_citizen_1", email: "citizen@example.com", name: "Ravi Kumar", role: "citizen" },
    { firebase_uid: "uid_vro_kankipadu", email: "vro_kankipadu@expert.gov.in", name: "Suresh VRO", role: "vro", location_code: "Krishna-Kankipadu-Kankipadu" },
    { firebase_uid: "uid_vro_gosala", email: "vro_gosala@expert.gov.in", name: "Mahesh VRO", role: "vro", location_code: "Krishna-Kankipadu-Gosala" },
    { firebase_uid: "uid_mro_kankipadu", email: "mro_kankipadu@expert.gov.in", name: "Anjali MRO", role: "mro", location_code: "Krishna-Kankipadu" },
    { firebase_uid: "uid_rdo_vijayawada", email: "rdo_vijayawada@expert.gov.in", name: "Vikram RDO", role: "rdo", location_code: "Krishna-Vijayawada" },
    { firebase_uid: "uid_admin", email: "admin@expert.gov.in", name: "System Admin", role: "admin" },
    { firebase_uid: "uid_new_admin", email: "23kb1a3037@nbkrist.org", name: "Requested Admin", role: "admin" },

    // Requested Role-Based Emails
    { firebase_uid: "uid_rdo_official", email: "rdo@revenue.gov.in", name: "Official RDO", role: "rdo", location_code: "Krishna-Vijayawada" },
    { firebase_uid: "uid_mro_official", email: "mro@revenue.gov.in", name: "Official MRO", role: "mro", location_code: "Krishna-Kankipadu" },
    { firebase_uid: "uid_vro_official", email: "vro@revenue.gov.in", name: "Official VRO", role: "vro", location_code: "Krishna-Kankipadu-Kankipadu" },
    { firebase_uid: "uid_collector_official", email: "collector@revenue.gov.in", name: "District Collector", role: "admin", location_code: "Krishna" },
    { firebase_uid: "uid_user_gmail", email: "user@gmail.com", name: "Standard User", role: "citizen" },
];

const LAND_RECORDS = [
    // Kankipadu Village
    { survey_number: "24/1", district: DISTRICT, mandal: "Kankipadu", village: "Kankipadu", owner_name: "Ravi Kumar", extent_acres: 2.5, status: "Active" },
    { survey_number: "24/2", district: DISTRICT, mandal: "Kankipadu", village: "Kankipadu", owner_name: "Siva Rao", extent_acres: 1.2, status: "Active" },
    { survey_number: "105", district: DISTRICT, mandal: "Kankipadu", village: "Kankipadu", owner_name: "Lakshmi Devi", extent_acres: 0.5, status: "Active" },
    // Gosala Village
    { survey_number: "88/A", district: DISTRICT, mandal: "Kankipadu", village: "Gosala", owner_name: "Venkatesh", extent_acres: 5.0, status: "Disputed" },
    // Penamaluru
    { survey_number: "12", district: DISTRICT, mandal: "Penamaluru", village: "Penamaluru", owner_name: "Krishna Mohan", extent_acres: 3.1, status: "Active" },
];

const GRIEVANCES = [
    {
        petitioner_name: "Ravi Kumar",
        mobile: "9876543210",
        category: "Land Dispute",
        description: "My land boundary is being encroached by neighbor near Survey No 24/1.",
        image_url: "/uploads/seed/petition_24_1.jpg",
        ocr_text: "To The MRO, Kankipadu. Use proper references. I, Ravi Kumar, owner of Survey 24/1, report encroachment.",
        ai_summary: "Petitioner claims boundary encroachment on Survey No 24/1. Action required: Field verification.",
        status: "Logged",
        district: DISTRICT,
        mandal: "Kankipadu",
        village: "Kankipadu",
        is_verified: false,
    },
    {
        petitioner_name: "Siva Rao",
        mobile: "9876500000",
        category: "Passbook",
        description: "Requesting replacement of damaged passbook for Survey 24/2.",
        image_url: "/uploads/seed/petition_passbook.jpg",
        ocr_text: "Subject: Passbook Issue. My old passbook is torn. Please issue new one. Survey No 24/2.",
        ai_summary: "Request for duplicate passbook due to damage. Survey No 24/2 verified.",
        status: "VRO_Verified",
        district: DISTRICT,
        mandal: "Kankipadu",
        village: "Kankipadu",
        is_verified: true,
    },
    {
        petitioner_name: "Lakshmi Devi",
        mobile: "9000012345",
        category: "Correction",
        description: "Name spelling mistake in Adangal.",
        image_url: "/uploads/seed/petition_corr.jpg",
        ocr_text: "My name is Lakshmi Devi, but in records it is Laxmi.",
        ai_summary: "Correction request for petitioner name. Needs ID proof verification.",
        status: "MRO_Approved",
        district: DISTRICT,
        mandal: "Kankipadu",
        village: "Kankipadu",
        is_verified: true,
    }
];

// --- SEED FUNCTION ---
const seedDB = async () => {
    try {
        console.log("🌱 Connecting to MongoDB...");
        await mongoose.connect(MONGO_URI);
        console.log("✅ Connected.");

        console.log("🧹 Clearing old seed data...");
        await User.deleteMany({});
        await Record.deleteMany({});
        await Grievance.deleteMany({});
        await AuditLog.deleteMany({});
        console.log("✅ Cleared Users, Records, Grievances, AuditLogs.");

        // 1. Users (Auth Integrations)
        console.log(`👤 Processing ${USERS.length} Users with Firebase...`);
        const processedUsers = [];

        for (const user of USERS) {
            try {
                // Try to create in Firebase
                const firebaseUser = await admin.auth().createUser({
                    email: user.email,
                    password: '12345678', // DEFAULT PASSWORD
                    displayName: user.name,
                    emailVerified: true
                });
                console.log(`  + Created Firebase User: ${user.email} -> ${firebaseUser.uid}`);
                processedUsers.push({ ...user, firebase_uid: firebaseUser.uid });
            } catch (error: any) {
                if (error.code === 'auth/email-already-exists') {
                    // console.log(`  * User exists in Firebase: ${user.email}, fetching UID...`);
                    try {
                        const existingUser = await admin.auth().getUserByEmail(user.email);
                        // console.log(`  -> Found UID: ${existingUser.uid}`);
                        processedUsers.push({ ...user, firebase_uid: existingUser.uid });
                    } catch (fetchErr) {
                        console.error(`  ! Failed to fetch existing user ${user.email}:`, fetchErr);
                    }
                } else {
                    console.error(`  ! Failed to create Firebase user ${user.email}:`, error.code || error.message);
                    // Still add to DB for manual fix later? Or skip.
                    // Adding with dummy UID so at least Role DB exists.
                    processedUsers.push(user);
                }
            }
        }

        console.log(`👤 Seeding ${processedUsers.length} Users to MongoDB...`);
        await User.insertMany(processedUsers);

        // 2. Records
        console.log(`📜 Seeding ${LAND_RECORDS.length} Land Records...`);
        await Record.insertMany(LAND_RECORDS);

        // 3. Grievances
        console.log(`📝 Seeding ${GRIEVANCES.length} Grievances...`);
        await Grievance.insertMany(GRIEVANCES);

        // 4. Audit Logs (System Start & Simulated Activity)
        console.log(`🔒 Seeding Audit Logs...`);
        const auditEntries = [
            {
                action: "SYSTEM_INIT",
                performed_by: "SYSTEM_SEEDER",
                role: "admin",
                details: { message: "Database seeded with initial records" },
                ip_address: "127.0.0.1",
                timestamp: new Date(Date.now() - 100000) // 10 mins ago
            },
            // Simulated User Journey: MRO Login
            {
                action: "LOGIN",
                performed_by: "uid_mro_kankipadu",
                role: "mro",
                details: { email: "mro_kankipadu@expert.gov.in", method: "Firebase" },
                ip_address: "192.168.1.50",
                timestamp: new Date(Date.now() - 80000)
            },
            // MRO Views a Grievance
            {
                action: "VIEW_GRIEVANCE",
                performed_by: "uid_mro_kankipadu",
                role: "mro",
                details: { grievanceId: "mock_id_123", petitioner: "Ravi Kumar" },
                ip_address: "192.168.1.50",
                timestamp: new Date(Date.now() - 60000)
            },
            // MRO Updates Status
            {
                action: "UPDATE_STATUS",
                performed_by: "uid_mro_kankipadu",
                role: "mro",
                details: { grievanceId: "mock_id_123", oldStatus: "Logged", newStatus: "MRO_Approved" },
                ip_address: "192.168.1.50",
                timestamp: new Date(Date.now() - 40000)
            }
        ];

        await AuditLog.insertMany(auditEntries);

        console.log("🎉 Seeding Complete! default password: '12345678'");
        process.exit(0);

    } catch (err) {
        console.error("❌ Seeding Failed:", err);
        process.exit(1);
    }
};

seedDB();
