import Header from "./components/header";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/home";
import VideosPage from "./pages/video";
import VideoDetailPage from "./pages/video-detail";
import ArtikelPage from "./pages/artikel";
import ForumPage from "./pages/forum";
import JurnalPage from "./pages/jurnal";
import LoginPage from "./pages/login";
import UserProfile from "./pages/user-profile";
import PostDetail from "./pages/post-detail";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoutes";
import Footer from "./components/footer";
import { ToastContainer } from "react-toastify";

export default function App() {
  return (
    <AuthProvider>
      <Header />
      <main className="pt-[80px] min-h-screen bg-(--bg)">
        <Routes>
          {/* public routes */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/videos" element={<VideosPage />} />
          <Route path="/videos/:id" element={<VideoDetailPage />} />
          <Route path="/artikel" element={<ArtikelPage />} />

          {/* protected routes */}
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <UserProfile />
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
            path="/post/:id"
            element={
              <ProtectedRoute>
                <PostDetail />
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
        <ToastContainer />
      </main>
      <Footer />
    </AuthProvider>
  );
}
