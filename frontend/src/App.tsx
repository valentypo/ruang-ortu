import Header from "./components/header";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/home";
import VideoPage from "./pages/video";
import ArtikelPage from "./pages/artikel";
import ForumPage from "./pages/forum";
import JurnalPage from "./pages/jurnal";
import SignupPage from "./pages/signup";
import DashboardPage from "./pages/dashboard";
import LoginPage from "./pages/login";

export default function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/video" element={<VideoPage />} />
        <Route path="/artikel" element={<ArtikelPage />} />
        <Route path="/forum" element={<ForumPage />} />
        <Route path="/jurnal" element={<JurnalPage />} />
      </Routes>
    </>
  );
}
