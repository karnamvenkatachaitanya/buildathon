# RevenueResQ - AI-Powered Land Grievance Redressal System

An intelligent, full-stack platform for managing land ownership disputes and grievances with AI-powered OCR, verification, and voice support. Built for government officials and citizens to streamline land record management and grievance resolution.

---

## 🎯 Project Overview

RevenueResQ is an **Agent Seva** application that digitizes and automates the land grievance redressal process using:
- **AI-powered OCR** to extract text from handwritten petitions
- **LLM-based classification** to categorize grievances
- **Voice-enabled interface** for accessibility
- **Multi-level RBAC** for different government officials (VRO, MRO, RDO, Admin)
- **Real-time analytics** and audit logging

---

## 🏗️ Tech Stack

### **Frontend**
- **React 19.2** - Modern UI framework with hooks
- **TypeScript 5.9** - Type-safe development
- **Vite 7.2** - Fast build tool and dev server
- **Tailwind CSS 4.1** - Utility-first styling
- **Radix UI** - Accessible component primitives
  - Dialog, Popover, Tabs, Scroll Area
- **React Router DOM 7.13** - Client-side routing
- **Lucide React 0.563** - Icon library
- **Axios 1.13** - HTTP client
- **Firebase 12.8** - Authentication & real-time data
- **jsPDF 4.0 + jsPDF-AutoTable 5.0** - PDF generation
- **ESLint & TypeScript-ESLint** - Code quality

### **Backend**
- **Node.js + Express 4.19** - RESTful API server
- **TypeScript 5.4** - Type-safe server code
- **MongoDB + Mongoose 8.3** - Document database
- **Firebase Admin SDK 12.1** - Authentication & services
- **Multer 1.4** - File upload handling
- **CORS 2.8** - Cross-origin resource sharing
- **dotenv 16.4** - Environment configuration
- **pdf-parse 1.1** - PDF text extraction

### **AI/ML Services**
- **PaddleOCR** - Optical Character Recognition for handwritten text
- **EasyOCR** - Alternative OCR engine with paragraph support
- **Ollama (Qwen2.5:1.5B)** - Local LLM for classification
- **gTTS** - Google Text-to-Speech for audio generation
- **PyTorch** - Deep learning framework
- **PaddlePaddle** - Machine learning toolkit

### **DevOps & Tools**
- **MongoDB** - Primary database
- **Firebase** - Cloud authentication & services
- **REST API** - MNC (Model-Navigation-Controller) architecture
- **Git** - Version control
- **ESLint** - Code linting

---

## ✨ Key Features

### **1. Multi-Role User System**
- **Citizens**: File grievances, track status, access services
- **VRO (Village Revenue Officer)**: Verify grievances at village level
- **MRO (Mandal Revenue Officer)**: Review and approve verified cases
- **RDO (Revenue Divisional Officer)**: Final authority for major disputes
- **Admin**: System-wide user management, analytics, and audit logs

### **2. Grievance Redressal Portal**
- **File New Grievance**: Upload handwritten petitions with images
- **Status Tracking**: Real-time updates on grievance progress
- **Categories**: Land Dispute, Correction, Passbook, Other
- **Workflow**: Logged → VRO_Verified → MRO_Approved → Resolved/Rejected
- **Multi-language Support**: Voice-enabled UI for accessibility

### **3. AI-Powered Analysis**
- **OCR Processing**: Automatic text extraction from petition images
- **Smart Classification**: LLM-based categorization using Ollama
- **Verification**: Cross-reference petitioner data with "Golden Records"
- **Audio Summary**: Text-to-speech generation for accessibility
- **Document Intelligence**: PDF and image text extraction

### **4. Land Records Management (1B/Adangal)**
- **Golden Record Database**: Survey-level land ownership records
  - Survey Number, District, Mandal, Village
  - Owner Name, Land Extent (in acres)
  - Status (Active/Disputed)
- **Advanced Search**: By survey number, location, or owner name
- **AI-Assisted Search**: Upload documents for automatic record lookup
- **Record Verification**: Link grievances to official land records

### **5. Official Dashboards**
- **VRO Dashboard**: Verify grievances, check village records, manage petitions
- **MRO Dashboard**: Review VRO referrals, approve or reject cases
- **RDO Dashboard**: Monitor district-wide grievances, enforce decisions
- **Admin Dashboard**:
  - User Management (add/remove/role assignment)
  - System Statistics (total users, active officials, uptime)
  - Audit Log Viewer (security & accountability)
  - Database Management

### **6. Citizen Portal**
- **Service Access**:
  - Section 1B - Land ownership certificates
  - Government Orders (GOs) - Official notifications
  - Grievance Redressal - Submit and track complaints
  - AI Verification - Smart document analysis
  - More Services - Extended features
- **User Dashboard**: View submitted grievances and their status
- **Settings**: Profile management and preferences

### **7. Public Services**
- **Government Orders (GOs)**: Access official notifications
- **1B Certificates**: Land ownership documentation
- **Coming Soon Features**: Expandable service offerings

### **8. Security & Accountability**
- **Firebase Authentication**: Secure sign-in with email/OAuth
- **Role-Based Access Control (RBAC)**: Permission system per role
- **Audit Logging**: Complete action history with:
  - User actions (login, approvals, updates)
  - IP address tracking
  - Timestamp records
  - Change details
- **Protected Routes**: Route guards for role-specific pages
- **Error Handling**: Comprehensive error middleware

### **9. Analytics & Reporting**
- **Grievance Analytics**:
  - Category distribution
  - Status breakdown
  - Processing timelines
  - Official performance metrics
- **Exportable Reports**: Data visualization for management

### **10. Voice & Accessibility Features**
- **Voice Input**: Micphone recording for grievance submission
- **Voice Output**: Audio playback of summaries and notifications
- **Text-to-Speech**: Accessible content for all users
- **Camera Integration**: Mobile-friendly image capture

---

## 🗂️ Project Structure

```
buildathon/
├── client/                          # React Frontend
│   ├── src/
│   │   ├── pages/                  # Route components
│   │   │   ├── AdminDashboard.tsx
│   │   │   ├── VRODashboard.tsx
│   │   │   ├── MRODashboard.tsx
│   │   │   ├── RDODashboard.tsx
│   │   │   ├── GrievanceRedressal.tsx
│   │   │   ├── AIVerification.tsx
│   │   │   ├── CitizenHome.tsx
│   │   │   ├── UserDashboard.tsx
│   │   │   └── Login.tsx
│   │   ├── components/             # Reusable UI components
│   │   │   ├── Navbar.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── ProtectedRoute.tsx
│   │   │   ├── AuditLogTable.tsx
│   │   │   └── DashboardRedirect.tsx
│   │   ├── context/                # React Context
│   │   │   └── AuthContext.tsx     # Authentication state
│   │   ├── hooks/                  # Custom React Hooks
│   │   │   └── useScrollReveal.ts  # Animation hook
│   │   ├── lib/                    # Utilities
│   │   │   ├── firebase.ts         # Firebase config
│   │   │   └── utils.ts            # Helper functions
│   │   ├── utils/
│   │   │   └── pdfGenerator.ts     # PDF creation utilities
│   │   ├── App.tsx                 # Root component
│   │   ├── main.tsx                # Entry point
│   │   └── index.css               # Global styles
│   ├── package.json                # Frontend dependencies
│   ├── vite.config.ts              # Vite configuration
│   ├── tsconfig.json               # TypeScript config
│   └── index.html                  # HTML entry point
│
├── server/                          # Express Backend
│   ├── src/
│   │   ├── controllers/            # Business logic handlers
│   │   │   ├── authController.ts
│   │   │   ├── grievanceController.ts
│   │   │   ├── recordController.ts
│   │   │   ├── userController.ts
│   │   │   ├── adminController.ts
│   │   │   ├── auditController.ts
│   │   │   ├── analyticsController.ts
│   │   │   └── publicController.ts
│   │   ├── routes/                 # API endpoints
│   │   │   ├── authRoutes.ts
│   │   │   ├── grievanceRoutes.ts
│   │   │   ├── recordRoutes.ts
│   │   │   ├── userRoutes.ts
│   │   │   ├── adminRoutes.ts
│   │   │   ├── auditRoutes.ts
│   │   │   ├── analyticsRoutes.ts
│   │   │   └── publicRoutes.ts
│   │   ├── models/                 # Database schemas
│   │   │   └── Schemas.ts          # Mongoose schemas
│   │   │       ├── User
│   │   │       ├── Record (1B/Adangal)
│   │   │       ├── Grievance
│   │   │       └── AuditLog
│   │   ├── services/               # Business logic layer
│   │   │   ├── authService.ts
│   │   │   ├── grievanceService.ts
│   │   │   ├── recordService.ts
│   │   │   ├── userService.ts
│   │   │   ├── auditService.ts
│   │   │   ├── analyticsService.ts
│   │   │   └── agent/              # AI Agent Services
│   │   │       ├── workflow.ts     # Main AI agent workflow
│   │   │       ├── ocr_engine.py   # OCR processing
│   │   │       └── tts_engine.py   # Text-to-speech
│   │   ├── middleware/             # Express middleware
│   │   │   ├── errorHandler.ts
│   │   │   ├── upload.ts           # File upload config
│   │   │   └── validate.ts         # Input validation
│   │   ├── config/                 # Configuration
│   │   │   ├── db.ts               # MongoDB connection
│   │   │   └── firebase.ts         # Firebase config
│   │   ├── utils/                  # Utility functions
│   │   │   ├── db.ts
│   │   │   ├── firebase.ts
│   │   │   └── logger.ts           # Logging utility
│   │   └── app.ts                  # Express app setup
│   ├── uploads/                    # File storage
│   │   ├── audio/                  # Generated audio files
│   │   └── temp/                   # Temporary files
│   ├── package.json                # Backend dependencies
│   ├── requirements.txt            # Python dependencies
│   ├── tsconfig.json               # TypeScript config
│   └── service-account.json        # Firebase service account
│
├── start_app.bat                   # Windows startup script
├── restart_app.bat                 # Windows restart script
└── README.md                       # This file
```

---

## 🚀 Getting Started

### **Prerequisites**
- Node.js 16+ and npm
- Python 3.8+
- MongoDB (local or Atlas)
- Firebase project with service account
- Ollama with Qwen2.5:1.5B model

### **Frontend Setup**
```bash
cd client
npm install
npm run dev        # Development server at http://localhost:5173
npm run build      # Production build
npm run lint       # Code linting
```

### **Backend Setup**
```bash
cd server
npm install
pip install -r requirements.txt

# Set up environment variables (.env)
PORT=5000
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/dbname
FIREBASE_DATABASE_URL=https://your-project.firebaseio.com
OLLAMA_API_URL=http://localhost:11434/api/generate

npm run dev        # Development with ts-node
npm run build      # TypeScript compilation
npm run seed       # Initialize database
```

---

## 📡 API Endpoints

### **Authentication**
- `POST /api/auth/login` - Firebase token login
- `POST /api/auth/sync` - Sync/create user

### **Grievances**
- `POST /api/grievance` - Submit new grievance
- `GET /api/grievance/:id` - Get grievance details
- `GET /api/grievance` - List grievances (with filters)
- `POST /api/grievance/:id/analyze` - Trigger AI analysis
- `PATCH /api/grievance/:id/status` - Update status

### **Records (1B)**
- `GET /api/records/search` - Search records by criteria
- `POST /api/records/upload-search` - AI-powered document search
- `GET /api/records/:id` - Get record details

### **Users**
- `GET /api/users` - List users
- `GET /api/users/:email` - Get user by email
- `PATCH /api/users/:email/role` - Update user role

### **Admin**
- `GET /api/admin/stats` - System statistics
- `POST /api/admin/users` - Manage users

### **Analytics**
- `GET /api/official/analytics` - Grievance analytics
- `GET /api/audit` - Audit logs

---

## 🤖 AI Agent Workflow

1. **OCR Processing**: Extract text from petition image
   - Uses PaddleOCR/EasyOCR
   - Handles handwritten and printed text
   - Output normalized and stored

2. **Classification**: Categorize grievance using LLM
   - Prompt: "Classify into Correction/Passbook/Land Dispute/Other"
   - Model: Ollama Qwen2.5:1.5B
   - Update category if it was "Other"

3. **Verification**: Check if survey number exists in records
   - Cross-reference extracted data
   - Mark as verified/unverified
   - Flag for manual review if needed

4. **Audio Summary**: Generate voice output
   - TTS uses gTTS (Google Text-to-Speech)
   - Languages supported: English (expandable)
   - Saved as MP3 in uploads/audio/

---

## 🔐 Security Features

- **Firebase Authentication**: Industry-standard sign-in
- **RBAC**: Role-based access control (Citizen, VRO, MRO, RDO, Admin)
- **Audit Logging**: Every action logged with user, IP, timestamp
- **Input Validation**: Middleware validation for all inputs
- **Error Handling**: Secure error messages without info leakage
- **File Upload Security**: Multer configuration with size limits

---

## 📊 Database Models

### **User**
```typescript
- email: string (unique)
- firebase_uid: string (unique)
- role: 'citizen' | 'vro' | 'mro' | 'rdo' | 'admin'
- name: string
- location_code?: string (for officials)
```

### **Record (1B/Adangal)**
```typescript
- survey_number: string
- district: string
- mandal: string
- village: string
- owner_name: string
- extent_acres: number
- status: 'Active' | 'Disputed'
```

### **Grievance**
```typescript
- petitioner_name: string
- mobile: string
- category: 'Land Dispute' | 'Correction' | 'Passbook' | 'Other'
- description: string
- image_url: string
- ocr_text?: string (AI extracted)
- ai_summary?: string (LLM generated)
- audio_url?: string (TTS generated)
- is_verified?: boolean
- status: 'Logged' | 'VRO_Verified' | 'MRO_Approved' | 'Rejected'
- createdAt: Date
- district?, mandal?, village?: string
- assigned_to?: string (official firebase_uid)
```

### **AuditLog**
```typescript
- action: string ('LOGIN', 'APPROVE_GRIEVANCE', 'UPDATE_RECORD', etc.)
- performed_by: string (User ID)
- role: string
- details: Object (change snapshot)
- timestamp: Date
- ip_address?: string
```

---

## 🛠️ Development Workflow

### **Code Quality**
- TypeScript for type safety
- ESLint for consistent code style
- Prettier formatting (configured)

### **Environment Variables**
Create `.env` files in both `client/` and `server/`:

**Server (.env)**
```
PORT=5000
MONGODB_URI=your_mongodb_connection
FIREBASE_API_KEY=your_api_key
FIREBASE_DATABASE_URL=your_database_url
OLLAMA_API_URL=http://localhost:11434/api/generate
```

**Client (.env)**
```
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_API_BASE_URL=http://localhost:5000/api
```

---

## 📈 Performance Features

- **Lazy Loading**: Route-based code splitting with React Router
- **Optimized Rendering**: React Suspense for async components
- **Image Optimization**: Lazy loading and responsive images
- **Database Indexing**: Composite indexes on frequently searched fields
- **Caching**: Firebase real-time data caching
- **CDN Ready**: Static assets optimized for delivery

---

## 🚀 Deployment

The application follows **MNC Architecture** (Model-Navigation-Controller):
- **Models**: MongoDB Mongoose schemas
- **Navigation**: React Router for frontend routing
- **Controller**: Express route handlers

### **Deployment Checklist**
- [ ] Set up MongoDB Atlas
- [ ] Create Firebase project and service account
- [ ] Configure environment variables
- [ ] Run `npm run build` for frontend
- [ ] Run `npm run build` for backend
- [ ] Set up Ollama on deployment server
- [ ] Configure Python dependencies
- [ ] Test all API endpoints
- [ ] Enable HTTPS
- [ ] Set up monitoring/logging

---

## 📝 License

This project is proprietary software for the Buildathon initiative.

---

## 👥 Team & Support

Built with ❤️ for improving government service delivery through technology.

For issues, feature requests, or collaborations, please create an issue in the repository.

---

## 🎓 Learning Resources

- **React Documentation**: https://react.dev
- **Express.js Guide**: https://expressjs.com
- **MongoDB**: https://docs.mongodb.com
- **Firebase**: https://firebase.google.com/docs
- **Tailwind CSS**: https://tailwindcss.com/docs
- **TypeScript**: https://www.typescriptlang.org/docs

---

**Last Updated**: February 28, 2026
