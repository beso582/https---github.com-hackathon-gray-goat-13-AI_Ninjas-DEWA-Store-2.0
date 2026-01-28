import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { authService } from './shared/services/auth.service';

// Employee Pages
import LandingPage from './employee/pages/LandingPage';
import EmployeeLogin from './employee/pages/EmployeeLogin';
import OffersPage from './employee/pages/OffersPage';
import OfferDetailsPage from './employee/pages/OfferDetailsPage';

// Partner Pages (placeholders for now)
import PartnerLogin from './partner/pages/PartnerLogin';

// Admin Pages (placeholders for now)
import AdminLogin from './admin/pages/AdminLogin';

import LoadingSpinner from './shared/components/LoadingSpinner';
import './shared/styles/index.css';

// Protected Route Component
const ProtectedRoute = ({ children, user, requiredRole }) => {
  if (!user) {
    return <Navigate to="/employee/login" replace />;
  }

  if (requiredRole && user.role !== requiredRole) {
    return <Navigate to="/" replace />;
  }

  return children;
};

function App() {
  const [user, setUser] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for existing session
    checkSession();

    // Listen for auth changes
    const { data: authListener } = authService.onAuthStateChange(async (event, session) => {
      if (session?.user) {
        try {
          const profile = await authService.getUserProfile(session.user.id);
          setUser({ ...session.user, ...profile });
          setUserProfile(profile);
        } catch (error) {
          console.error('Error fetching user profile:', error);
        }
      } else {
        setUser(null);
        setUserProfile(null);
      }
    });

    return () => {
      authListener?.subscription?.unsubscribe();
    };
  }, []);

  const checkSession = async () => {
    try {
      const session = await authService.getSession();
      if (session?.user) {
        const profile = await authService.getUserProfile(session.user.id);
        setUser({ ...session.user, ...profile });
        setUserProfile(profile);
      }
    } catch (error) {
      console.error('Error checking session:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await authService.signOut();
      setUser(null);
      setUserProfile(null);
    } catch (error) {
      console.error('Error logging out:', error);
    }
  };

  if (loading) {
    return <LoadingSpinner text="Loading..." />;
  }

  return (
    <BrowserRouter>
      <Routes>
        {/* Public Landing Page */}
        <Route path="/" element={<LandingPage user={user} />} />

        {/* Employee Routes */}
        <Route path="/employee/login" element={<EmployeeLogin />} />
        <Route
          path="/employee/offers"
          element={
            <ProtectedRoute user={user} requiredRole="employee">
              <OffersPage user={user} onLogout={handleLogout} />
            </ProtectedRoute>
          }
        />
        <Route
          path="/employee/offers/:id"
          element={
            <ProtectedRoute user={user} requiredRole="employee">
              <OfferDetailsPage user={user} onLogout={handleLogout} />
            </ProtectedRoute>
          }
        />

        {/* Partner Routes */}
        <Route path="/partner/login" element={<PartnerLogin />} />

        {/* Admin Routes */}
        <Route path="/admin/login" element={<AdminLogin />} />

        {/* Catch all */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
