import { Card, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Play, Clock } from "lucide-react";
import { Link } from "react-router-dom";

interface VideoCardProps {
  _id: number;
  title: string;
  description: string;
  duration: string;
  category: string;
  thumbnail: string;
}

export const VideoCard = ({
  _id,
  title,
  description,
  duration,
  category,
  thumbnail,
}: VideoCardProps) => {
  return (
    <Link to={`/videos/${_id}`}>
      <Card className="group cursor-pointer rounded-2xl overflow-hidden bg-(--surface) border border-(--border) hover:shadow-lg transition-all duration-300 h-full flex flex-col">
        {/* Thumbnail */}
        <div className="relative aspect-video overflow-hidden bg-(--muted)/10">
          <img
            src={thumbnail}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />

          {/* Overlay Play Icon */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition duration-300 flex items-center justify-center">
            <div className="w-14 h-14 rounded-full bg-(--brand) text-(--brand-contrast) flex items-center justify-center group-hover:scale-110 shadow-md transition-all duration-300">
              <Play className="w-6 h-6 ml-1" fill="currentColor" />
            </div>
          </div>

          {/* Duration Badge */}
          <div className="absolute bottom-2 right-2 bg-black/70 text-white px-2 py-1 rounded text-xs flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {duration}
          </div>
        </div>

        {/* Info Section */}
        <CardHeader className="p-4 flex-1 flex flex-col">
          <Badge
            variant="secondary"
            className="text-xs mb-2 bg-(--brand)/10 text-(--brand) rounded-md"
          >
            {category}
          </Badge>
          <CardTitle className="text-lg text-(--foreground) group-hover:text-(--brand) transition-colors">
            {title}
          </CardTitle>

          <div className="relative mt-1 flex-1">
            <CardDescription className="text-(--muted) line-clamp-3 overflow-hidden">
              {description}
            </CardDescription>

            <div className="absolute bottom-0 left-0 right-0 h-6 bg-gradient-to-t from-[--surface] to-transparent pointer-events-none" />
          </div>
        </CardHeader>
      </Card>
    </Link>
  );
};
