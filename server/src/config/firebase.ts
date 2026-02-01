import admin from 'firebase-admin';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config();

// Initialize Firebase Admin
// Check if service account exists, otherwise warn (mock mode or manual setup needed)
try {
    const serviceAccountPath = process.env.FIREBASE_SERVICE_ACCOUNT_PATH || '../../service-account.json';
    // Use absolute path resolution if needed in production
    const resolvedPath = path.resolve(process.cwd(), serviceAccountPath);

    // Note: ensure service-account.json is valid JSON
    const serviceAccount = require(resolvedPath);

    if (serviceAccount.docs) {
        console.warn("Using Placeholder Service Account. Auth Verification will fail until replaced.");
    } else {
        admin.initializeApp({
            credential: admin.credential.cert(serviceAccount)
        });
        console.log("Firebase Admin Initialized");
    }

} catch (error) {
    console.warn("Firebase Init Failed (likely missing service-account.json). Auth features will be disabled.", error);
}

export const verifyToken = async (token: string) => {
    if (!admin.apps.length) return null; // Mock or fail if not init
    try {
        const decodedToken = await admin.auth().verifyIdToken(token);
        return decodedToken;
    } catch (error) {
        console.error("Token verification failed:", error);
        return null;
    }
};

export default admin;
