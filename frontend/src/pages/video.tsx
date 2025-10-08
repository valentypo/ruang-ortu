import { useEffect, useState } from "react";
import { VideoCard } from "../components/videos/video-card";

const VideosPage = () => {
  const [videos, setVideos] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const res = await fetch("http://localhost:3000/api/videos");
        if (!res.ok) throw new Error("Failed to fetch videos");
        const data = await res.json();
        setVideos(data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchVideos();
  }, []);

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
      {/* Header Section */}
      <div className="mb-8 text-center md:text-left">
        <h1 className="text-3xl font-bold text-(--foreground) mb-2">
          Video Edukasi
        </h1>
        <p className="text-(--muted)">
          Pelajari parenting dengan video singkat dan praktis
        </p>
      </div>

      {/* Video Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {videos.length > 0 ? (
          videos.map((video) => (
            <VideoCard key={video._id} {...video} />
          ))
        ) : (
          <p className="text-center text-(--muted) col-span-full">
            Belum ada video tersedia.
          </p>
        )}
      </div>
    </main>
  );
};

export default VideosPage;