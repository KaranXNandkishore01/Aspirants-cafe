import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { ToastContainer } from './components/common/ToastContainer';
import { Snowfall } from './components/common/Snowfall';
import { LandingPage } from './pages/LandingPage';
import { DashboardPage } from './pages/DashboardPage';
import { ResourceLibraryPage } from './pages/ResourceLibraryPage';
import { ResourceDetailsPage } from './pages/ResourceDetailsPage';
import { UploadResourcePage } from './pages/UploadResourcePage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { ForgotPasswordPage } from './pages/ForgotPasswordPage';
import { ProfilePage } from './pages/ProfilePage';
import { CataloguePage } from './pages/CataloguePage';
import { CourseDetailPage } from './pages/CourseDetailPage';
import { SubjectDetailPage } from './pages/SubjectDetailPage';
import { AdminCataloguePage } from './pages/AdminCataloguePage';

export function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/catalogue" element={<CataloguePage />} />
          <Route path="/catalogue/course/:courseId" element={<CourseDetailPage />} />
          <Route path="/catalogue/subject/:subjectId" element={<SubjectDetailPage />} />
          <Route path="/admin/catalogue" element={<AdminCataloguePage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/resources" element={<ResourceLibraryPage />} />
          <Route path="/resources/:id" element={<ResourceDetailsPage />} />
          <Route path="/upload" element={<UploadResourcePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <Snowfall />
        <ToastContainer />
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
