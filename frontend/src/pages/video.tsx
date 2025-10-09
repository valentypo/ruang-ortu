import { useEffect, useState, useMemo } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { VideoCard } from "../components/videos/video-card";
import { SearchBar } from "../components/search-bar";
import api from "../../api/api";
import { SmartPagination } from "../components/smart-pagination";

const VideosPage = () => {
  const [videos, setVideos] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const navigate = useNavigate();
  const location = useLocation();

  const searchParams = new URLSearchParams(location.search);
  const queryParam = searchParams.get("query") || "";

  const [searchQuery, setSearchQuery] = useState(queryParam);
  const [currentPage, setCurrentPage] = useState(1);

  const videosPerPage = 9;

  useEffect(() => {
    setCurrentPage(1);
  }, [queryParam]);

  const totalPages = Math.ceil(
    (videos.filter((video) =>
      video.title.toLowerCase().includes(queryParam.toLowerCase())
    ).length || 1) / videosPerPage
  );

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages || 1);
    }
  }, [totalPages, currentPage]);

const shuffleArray = (array: any[]) => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

useEffect(() => {
  const fetchVideos = async () => {
    try {
      const res = await api.get("/api/videos");
      const shuffledData = shuffleArray(res.data);
      setVideos(shuffledData);
    } catch (err: any) { 
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
  fetchVideos();
}, []);

  const handleSearch = () => {
    if (searchQuery.trim()) {
      navigate(`?query=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      navigate("/videos");
    }
  };

  const filteredVideos = useMemo(() => {
    return videos.filter((video) =>
      video.title.toLowerCase().includes(queryParam.toLowerCase())
    );
  }, [videos, queryParam]);

  const startIndex = (currentPage - 1) * videosPerPage;
  const currentVideos = filteredVideos.slice(
    startIndex,
    startIndex + videosPerPage
  );

  if (loading)
    return (
      <div className="text-center py-20 text-(--muted)">
        Loading videos...
      </div>
    );

  if (error)
    return (
      <div className="text-center py-20 text-red-500">
        Error: {error}
      </div>
    );

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      {/* Header */}
      <div className="mb-6 text-center md:text-left">
        <h1 className="text-3xl font-bold text-(--foreground) mb-2">
          Video Edukasi
        </h1>
        <p className="text-(--muted)">
          Pelajari parenting dengan video singkat dan praktis
        </p>
      </div>

      {/* Search Bar */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSearch();
        }}
      >
        <SearchBar
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          placeholder="Cari video parenting..."
        />
      </form>

      {/* Results Info */}
      {queryParam && (
        <p className="text-(--muted) mb-6">
          Menampilkan hasil untuk:{" "}
          <span className="text-(--brand) font-semibold">"{queryParam}"</span>
        </p>
      )}

      {/* Video Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
        {currentVideos.length > 0 ? (
          currentVideos.map((video) => (
            <VideoCard key={video._id} {...video} />
          ))
        ) : (
          <p className="text-center text-(--muted) col-span-full">
            {queryParam
              ? `Tidak ada video yang cocok dengan "${queryParam}".`
              : "Belum ada video tersedia."}
          </p>
        )}
      </div>

      {/* Pagination */}
      <SmartPagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={(page) => {
          window.scrollTo({ top: 0, behavior: "smooth" });
          setCurrentPage(page);
        }}
      />

    </main>
  );
};

export default VideosPage;