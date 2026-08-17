import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext.jsx';
import { SeasonProvider } from './context/SeasonContext.jsx';
import Navbar from './components/layout/Navbar.jsx';
import ProtectedRoute from './components/layout/ProtectedRoute.jsx';

import Dashboard from './pages/Dashboard.jsx';
import Drivers from './pages/Drivers.jsx';
import DriverProfile from './pages/DriverProfile.jsx';
import Teams from './pages/Teams.jsx';
import TeamProfile from './pages/TeamProfile.jsx';
import Calendar from './pages/Calendar.jsx';
import RaceDetail from './pages/RaceDetail.jsx';
import Standings from './pages/Standings.jsx';
import History from './pages/History.jsx';
import AdminLogin from './pages/AdminLogin.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx';
import AdminRaceResults from './pages/AdminRaceResults.jsx';

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <SeasonProvider>
          <Navbar />
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/drivers" element={<Drivers />} />
            <Route path="/drivers/:id" element={<DriverProfile />} />
            <Route path="/teams" element={<Teams />} />
            <Route path="/teams/:id" element={<TeamProfile />} />
            <Route path="/calendar" element={<Calendar />} />
            <Route path="/race/:id" element={<RaceDetail />} />
            <Route path="/standings" element={<Standings />} />
            <Route path="/history" element={<History />} />
            <Route path="/admin" element={<AdminLogin />} />
            <Route path="/admin/dashboard" element={
              <ProtectedRoute><AdminDashboard /></ProtectedRoute>
            } />
            <Route path="/admin/race/:id/results" element={
              <ProtectedRoute><AdminRaceResults /></ProtectedRoute>
            } />
          </Routes>
        </SeasonProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
