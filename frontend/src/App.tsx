import Header from "./components/header";
import { Routes, Route, BrowserRouter } from "react-router-dom";
import Home from "./pages/home";
import VideoPage from "./pages/video";
import ArtikelPage from "./pages/artikel";
import ForumPage from "./pages/forum";
import JurnalPage from "./pages/jurnal";
import SignupPage from "./pages/signup";
import DashboardPage from "./pages/dashboard";
import LoginPage from "./pages/login";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoutes";

export default function App() {
  return (
    <AuthProvider>
      <Header />
      <Routes>
        {/* public routes */}
        <Route path="/" element={<Home />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/video" element={<VideoPage />} />
        <Route path="/artikel" element={<ArtikelPage />} />

        {/* protected routes */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/forum"
          element={
            <ProtectedRoute>
              <ForumPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/jurnal"
          element={
            <ProtectedRoute>
              <JurnalPage />
            </ProtectedRoute>
          }
        />
      </Routes>
    </AuthProvider>
  );
}
