import admin from 'firebase-admin';
import path from 'path';
import dotenv from 'dotenv';

dotenv.config();

const serviceAccountPath = process.env.FIREBASE_SERVICE_ACCOUNT_PATH;
if (serviceAccountPath) {
    try {
        // Resolve absolute path
        const resolvedPath = path.resolve(__dirname, '../../', serviceAccountPath);
        
        // eslint-disable-next-line @typescript-eslint/no-var-requires
        const serviceAccount = require(resolvedPath);
        
        // Check if it's a valid service account (has project_id)
        if (serviceAccount.project_id) {
            // Prevent re-initialization
            if (!admin.apps.length) {
                admin.initializeApp({
                    credential: admin.credential.cert(serviceAccount)
                });
                console.log("Firebase Admin Initialized");
            }
        } else {
            console.warn("Invalid service account file - missing project_id. Firebase features disabled.");
        }
    } catch (error: any) {
        console.warn("Firebase Init Warning:", error?.message || error);
        console.warn("Firebase features disabled. System login will still work.");
    }
} else {
    console.warn("FIREBASE_SERVICE_ACCOUNT_PATH not set - Firebase features disabled");
}

export default admin;