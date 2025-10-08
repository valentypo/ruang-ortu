import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { Card, CardContent } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Clock, Calendar, ArrowLeft, Tag } from "lucide-react";

const VideoDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [video, setVideo] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchVideo = async () => {
      try {
        const res = await fetch(`http://localhost:3000/api/videos/${id}`);
        console.log("Fetching video with ID:", id);
        if (!res.ok) throw new Error("Video not found");
        const data = await res.json();
        setVideo(data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchVideo();
  }, [id]);

  if (loading)
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <p className="text-(--muted)">Loading video...</p>
      </div>
    );

  if (error || !video)
    return (
      <div className="flex items-center justify-center min-h-[60vh] px-4">
        <Card className="p-8 text-center max-w-md w-full">
          <h2 className="text-2xl font-bold mb-4">Video tidak ditemukan</h2>
          <Button onClick={() => navigate("/videos")}>Kembali ke Video</Button>
        </Card>
      </div>
    );

  return (
    <main className="max-w-6xl mx-auto px-4 py-8 space-y-6">
      {/* Back Button */}
      <Button
        variant="ghost"
        onClick={() => navigate("/videos")}
        className="mb-2 flex items-center gap-2 text-sm text-(--text-3)
          hover:text-(--hover-brand) hover:bg-(--hover-bg) transition-all duration-200"
      >
        <ArrowLeft className="w-4 h-4" />
        Kembali
      </Button>

      {/* Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left - Video Player & Description */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="overflow-hidden border border-(--border) shadow-sm bg-(--surface-1)">
            <div className="aspect-video bg-(--surface-3)">
              <iframe
                src={video.url.includes("embed")
                  ? video.url
                  : `https://www.youtube.com/embed/${
                      video.url.split("v=")[1]
                    }`}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                title={video.title}
              />
            </div>

            <CardContent className="p-6 space-y-4">
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-(--text-1) mb-3 leading-snug">
                  {video.title}
                </h1>
                <div className="flex flex-wrap items-center gap-4 text-sm text-(--text-3)">
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4 text-(--brand-muted)" />
                    {video.duration}
                  </div>
                  {video.uploadedAt && (
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4 text-(--brand-muted)" />
                      {new Date(video.uploadedAt).toLocaleDateString("id-ID", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </div>
                  )}
                </div>
              </div>

              {/* Description */}
              <div className="pt-4 border-t border-(--border)">
                <h2 className="font-semibold text-lg mb-2 text-(--text-1)">
                  Deskripsi
                </h2>
                <p className="text-(--text-2) leading-relaxed text-sm md:text-base">
                  {video.description}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right - Sidebar */}
        <aside className="space-y-6">
          <Card className="p-6 border border-(--border) shadow-sm bg-(--surface-2)">
            <h3 className="font-semibold text-lg mb-4 text-(--text-1)">
              Informasi Video
            </h3>

            <div className="space-y-5 text-sm">
              {video.ageRange && (
                <div>
                  <p className="text-(--text-3) mb-1">Rentang Usia</p>
                  <Badge
                    variant="secondary"
                    className="text-sm px-3 py-1 bg-(--brand-light) text-(--brand-dark)
                    hover:bg-(--hover-brand) hover:text-white transform hover:scale-105 
                    transition-all duration-200 font-medium"
                  >
                    {video.ageRange}
                  </Badge>
                </div>
              )}

              {video.duration && (
                <div>
                  <p className="text-(--text-3) mb-1">Durasi</p>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-(--brand-muted)" />
                    <span className="font-medium text-(--text-1)">
                      {video.duration}
                    </span>
                  </div>
                </div>
              )}

              {video.uploadedAt && (
                <div>
                  <p className="text-(--text-3) mb-1">Diunggah</p>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-(--brand-muted)" />
                    <span className="font-medium text-(--text-1)">
                      {new Date(video.uploadedAt).toLocaleDateString("id-ID", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </span>
                  </div>
                </div>
              )}

              {video.tags && video.tags.length > 0 && (
                <div>
                  <p className="text-(--text-3) mb-1 flex items-center gap-1">
                    <Tag className="w-4 h-4 text-(--brand-muted)" />
                    Tag
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {video.tags.map((tag: string, index: number) => (
                      <Badge
                        key={index}
                        variant="outline"
                        className="text-xs font-medium border-(--border) text-(--text-2)
                        hover:bg-(--hover-brand) hover:text-white hover:border-transparent
                        transform hover:scale-105 transition-all duration-200"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </Card>
        </aside>
      </div>
    </main>
  );
};

export default VideoDetailPage;
