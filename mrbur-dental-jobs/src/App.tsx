import { Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Jobs from './pages/public/Jobs';
import Employers from './pages/public/Employers';
import JobSeeker from './pages/public/JobSeeker';

import Login from './pages/auth/Login';
import Signup from './pages/auth/Signup';
import Home from './pages/public/Home';

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/employers" element={<Employers />} />
        <Route path="/jobseeker" element={<JobSeeker />} />
        <Route path="/seekers" element={<Navigate to="/jobseeker" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Route>
    </Routes>
  );
}

export default App;
