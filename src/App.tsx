import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { theme } from './theme';
import { useAppStore } from './store';

// Páginas
import { Splash } from './pages/Splash';
import { Login } from './pages/Login';
import { Signup } from './pages/Signup';
import { Onboarding } from './pages/Onboarding';
import { Home } from './pages/Home';
import { PitchDetail } from './pages/PitchDetail';
import { Schedule } from './pages/Schedule';
import { Checkout } from './pages/Checkout';
import { Success } from './pages/Success';
import { Bookings } from './pages/Bookings';
import { Support } from './pages/Support';
import { Profile } from './pages/Profile';

function App() {
  const { isAuthenticated } = useAppStore();

  return (
    <Router>
      <div style={{ backgroundColor: theme.background, color: theme.textPrimary, minHeight: '100vh' }}>
        <Routes>
          <Route path="/" element={<Splash />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/onboarding" element={isAuthenticated ? <Onboarding /> : <Navigate to="/login" replace />} />
          <Route path="/home" element={isAuthenticated ? <Home /> : <Navigate to="/login" replace />} />
          <Route path="/pitch/:id" element={isAuthenticated ? <PitchDetail /> : <Navigate to="/login" replace />} />
          <Route path="/schedule/:id" element={isAuthenticated ? <Schedule /> : <Navigate to="/login" replace />} />
          <Route path="/checkout" element={isAuthenticated ? <Checkout /> : <Navigate to="/login" replace />} />
          <Route path="/success" element={isAuthenticated ? <Success /> : <Navigate to="/login" replace />} />
          <Route path="/bookings" element={isAuthenticated ? <Bookings /> : <Navigate to="/login" replace />} />
          <Route path="/support" element={isAuthenticated ? <Support /> : <Navigate to="/login" replace />} />
          <Route path="/profile" element={isAuthenticated ? <Profile /> : <Navigate to="/login" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
