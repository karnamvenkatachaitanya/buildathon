import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import connectDB from './utils/db';
import { errorHandler } from './middleware/errorHandler';

// Routes
import authRoutes from './routes/authRoutes';
import authSystemRoutes from './routes/auth';
import userRoutes from './routes/userRoutes';
import grievanceRoutes from './routes/grievanceRoutes';
import analyticsRoutes from './routes/analyticsRoutes';
import recordRoutes from './routes/recordRoutes';
import auditRoutes from './routes/auditRoutes';
import adminRoutes from './routes/adminRoutes';
import publicRoutes from './routes/publicRoutes';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to Database
connectDB();

// Middleware
app.use(cors());
app.use(express.json());
// Serve uploaded images
app.use('/uploads', express.static(path.join(__dirname, '../../uploads')));

// Mount Routes
app.use('/api/auth', authRoutes);
app.use('/api/auth', authSystemRoutes);
app.use('/api/users', userRoutes);
app.use('/api/grievance', grievanceRoutes);
app.use('/api/official/grievance', grievanceRoutes);
app.use('/api/official/analytics', analyticsRoutes);
app.use('/api/audit', auditRoutes);
app.use('/api/records', recordRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/public', publicRoutes);

// Base Route
app.get('/', (req, res) => {
    res.send('RevenueResQ API is running with MNC Architecture');
});

// Error Handling
app.use(errorHandler);

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

export default app;