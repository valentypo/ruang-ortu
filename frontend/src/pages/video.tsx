import { useEffect, useState, useMemo } from "react";
import { VideoCard } from "../components/videos/video-card";
import { SearchBar } from "../components/search-bar";
import { Button } from "../components/ui/button";

const VideosPage = () => {
  const [videos, setVideos] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const videosPerPage = 9;

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(searchQuery);
    }, 200);

    return () => clearTimeout(timer);
  }, [searchQuery]);
  
  // untuk shuffle video, biar random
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
        const res = await fetch("http://localhost:3000/api/videos");
        if (!res.ok) throw new Error("Failed to fetch videos");
        const data = await res.json();
        const shuffledData = shuffleArray(data);
        setVideos(shuffledData);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchVideos();
  }, []);

  const filteredVideos = useMemo(() => {
    return videos.filter((video) =>
      video.title.toLowerCase().includes(debouncedQuery.toLowerCase())
    );
  }, [videos, debouncedQuery]);

  const totalPages = Math.ceil(filteredVideos.length / videosPerPage);
  const startIndex = (currentPage - 1) * videosPerPage;
  const currentVideos = filteredVideos.slice(
    startIndex,
    startIndex + videosPerPage
  );

  const handlePageChange = (page: number) => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setCurrentPage(page);
  };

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
      <SearchBar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        placeholder="Cari video parenting..."
      />

      {/* Video Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
        {currentVideos.length > 0 ? (
          currentVideos.map((video) => (
            <VideoCard key={video._id} {...video} />
          ))
        ) : (
          <p className="text-center text-(--muted) col-span-full">
            {debouncedQuery
              ? "Tidak ada video yang cocok dengan pencarianmu."
              : "Belum ada video tersedia."}
          </p>
        )}
      </div>

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex justify-center gap-2 flex-wrap">
          {Array.from({ length: totalPages }, (_, index) => (
            <Button
              key={index}
              variant={currentPage === index + 1 ? "default" : "outline"}
              onClick={() => handlePageChange(index + 1)}
              className={`w-10 h-10 rounded-full ${
                currentPage === index + 1
                  ? "bg-(--brand) text-white"
                  : "border-(--border) text-(--foreground)"
              }`}
            >
              {index + 1}
            </Button>
          ))}
        </div>
      )}
    </main>
  );
};

export default VideosPage;