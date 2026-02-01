import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from '@/context/AuthContext';
import CitizenHome from '@/pages/CitizenHome';
import Login from '@/pages/Login';
import VRODashboard from '@/pages/VRODashboard';
import MRODashboard from '@/pages/MRODashboard';
import RDODashboard from '@/pages/RDODashboard';
import OneB from '@/pages/OneB';
import MoreServices from '@/pages/MoreServices';
import GOs from '@/pages/GOs';
import GrievanceRedressal from '@/pages/GrievanceRedressal';
import AIVerification from '@/pages/AIVerification';
import AdminDashboard from '@/pages/AdminDashboard';
// import ProtectedRoute from './components/ProtectedRoute'; // Can implement this later

import UserDashboard from '@/pages/UserDashboard';
import Status from '@/pages/Status';
import Settings from '@/pages/Settings';
import ComingSoon from '@/pages/ComingSoon';

// Placeholder for Official Dashboard parent if needed, but managing individual ones is fine
// We can use a Layout component later for shared dashboard logic

const App = () => {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
          <Routes>
            <Route path="/" element={<CitizenHome />} />
            <Route path="/login" element={<Login />} />

            {/* Citizen Dashboard */}
            <Route path="/dashboard" element={<UserDashboard />} />

            {/* Official Dashboards - Secured by RBAC check in components */}
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/vro" element={<VRODashboard />} />
            <Route path="/mro" element={<MRODashboard />} />
            <Route path="/rdo" element={<RDODashboard />} />

            {/* Public Services */}
            <Route path="/1b" element={<OneB />} />
            <Route path="/more" element={<MoreServices />} />
            <Route path="/gos" element={<GOs />} />
            <Route path="/grievance" element={<GrievanceRedressal />} />
            <Route path="/ai-verification" element={<AIVerification />} />
            <Route path="/status" element={<Status />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/coming-soon" element={<ComingSoon />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
};

export default App;
