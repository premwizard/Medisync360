import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import ErrorBoundary from './components/ErrorBoundary';

// Layouts & Pages
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/auth/LoginPage';
import DashboardLayout from './components/layout/DashboardLayout';
import DashboardOverview from './pages/DashboardOverview';
import RegisterPage from './pages/auth/RegisterPage';

// Modules
import PatientTimeline from './modules/patient/PatientTimeline';
import ConsultationChat from './modules/collaboration/ConsultationChat';
import AIAdvocate from './modules/ai/AIAdvocate';
import ShiftMarketplace from './modules/workforce/ShiftMarketplace';
import ShiftManager from './modules/workforce/ShiftManager';
import CredentialingVerifier from './modules/workforce/CredentialingVerifier';
import InteropLab from './modules/interop/InteropLab';
import SurgicalDashboard from './modules/surgery/SurgicalDashboard';
import EnhancedRiskAssessment from './modules/surgery/EnhancedRiskAssessment';
import HoloCareHub from './modules/education/HoloCareHub';
import AdvancedHoloTutor from './modules/education/AdvancedHoloTutor';
import SustainabilityHub from './modules/sustainability/SustainabilityHub';


import ProfilePage from './pages/ProfilePage';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Protected Dashboard Routes */}
          <Route path="/" element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
            <Route path="dashboard" element={<DashboardOverview />} />
            <Route path="profile" element={<ProfilePage />} />

            {/* Module Routes nested under Dashboard */}
            <Route path="patient/:patientId/timeline" element={<ErrorBoundary><PatientTimeline /></ErrorBoundary>} />
            <Route path="chat" element={<ConsultationChat />} />
            <Route path="advocate" element={<AIAdvocate />} />

            <Route path="workforce" element={<ShiftMarketplace />} />
            <Route path="manager" element={<ShiftManager />} />
            <Route path="credentials" element={<CredentialingVerifier />} />

            <Route path="interop" element={<InteropLab />} />

            <Route path="surgery" element={<SurgicalDashboard />} />
            <Route path="surgery-advanced" element={<EnhancedRiskAssessment />} />

            <Route path="eco" element={<SustainabilityHub />} />


            <Route path="holocare" element={<HoloCareHub />} />
            <Route path="holocare-advanced" element={<AdvancedHoloTutor />} />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
