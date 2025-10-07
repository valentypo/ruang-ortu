import Header from "./components/header"
import { Routes, Route } from "react-router-dom"
import Home from "./pages/home"
import VideoPage from "./pages/video"
import ArtikelPage from "./pages/artikel"
import ForumPage from "./pages/forum"
import JurnalPage from "./pages/jurnal"

export default function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/video" element={<VideoPage />} />
        <Route path="/artikel" element={<ArtikelPage />} />
        <Route path="/forum" element={<ForumPage />} />
        <Route path="/jurnal" element={<JurnalPage />} />
      </Routes>
    </>
  )
}