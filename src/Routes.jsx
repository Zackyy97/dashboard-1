import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import StudentLogin from './pages/student-login';
import LandingPage from './pages/landing-page';
import ClassManagement from './pages/class-management';
import StudentDashboard from './pages/student-dashboard';
import TeacherLogin from './pages/teacher-login';
import TeacherDashboard from './pages/teacher-dashboard';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<ClassManagement />} />
        <Route path="/student-login" element={<StudentLogin />} />
        <Route path="/landing-page" element={<LandingPage />} />
        <Route path="/class-management" element={<ClassManagement />} />
        <Route path="/student-dashboard" element={<StudentDashboard />} />
        <Route path="/teacher-login" element={<TeacherLogin />} />
        <Route path="/teacher-dashboard" element={<TeacherDashboard />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
