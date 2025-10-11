import { Card, CardDescription, CardHeader, CardTitle, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";
import { Play, Clock, ArrowUpRight, Video } from "lucide-react";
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
    <Link to={`/videos/${_id}`} className="block group">
      <Card className="relative cursor-pointer rounded-3xl overflow-hidden bg-(--surface-1) border-2 border-(--border) hover:border-(--brand-light) hover:shadow-2xl hover:shadow-(--brand)/10 hover:translate-y-[-4px] transition-all duration-500 h-full flex flex-col">
        
        {/* Shimmer Effect */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10">
          <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-(--surface-1)/80" />
        </div>

        {/* Thumbnail Section */}
        <div className="relative aspect-video overflow-hidden bg-(--surface-3)">
          <img
            src={thumbnail}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          />

          {/* Overlay Play Icon */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 flex items-center justify-center transition-all duration-500">
            <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-(--brand) text-(--brand-contrast) flex items-center justify-center shadow-lg shadow-(--brand)/30 group-hover:scale-110 transition-all duration-300 opacity-0 group-hover:opacity-100">
              <Play className="w-6 h-6 md:w-7 md:h-7 ml-0.5" fill="currentColor" />
            </div>
          </div>

          {/* Duration Badge */}
          <div className="absolute bottom-3 right-3 bg-black/70 text-white px-3 py-1.5 rounded-full text-xs flex items-center gap-1.5 font-medium backdrop-blur-sm">
            <Clock className="w-3.5 h-3.5" />
            {duration}
          </div>
        </div>

        <CardHeader className="relative z-10 pb-4 pt-4">
          {/* Category Badge */}
          <div className="flex items-center justify-between mb-3">
            <span className="relative inline-flex items-center gap-1.5 bg-(--accent-2) text-(--brand-contrast) text-xs font-semibold px-4 py-1.5 rounded-full shadow-lg shadow-(--brand)/25 group-hover:shadow-(--brand)/40 group-hover:scale-105 transition-all duration-300">
              <Video className="w-3 h-3" />
              {category}
            </span>
          </div>

          {/* Title */}
          <CardTitle className="text-xl font-bold text-(--text-1) group-hover:text-(--brand) transition-colors duration-300 leading-tight mb-3 line-clamp-2">
            {title}
          </CardTitle>

          {/* Description */}
          <CardDescription className="text-(--text-3) text-sm leading-relaxed line-clamp-2">
            {description}
          </CardDescription>
        </CardHeader>

        <CardContent className="relative z-10 mt-auto pt-0 pb-6">
          {/* Enhanced CTA */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-(--brand) font-semibold text-sm group-hover:text-(--hover-brand) transition-colors">
              <Play className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
              <span>Tonton Video</span>
            </div>
            
            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-(--brand) text-(--brand-contrast) group-hover:bg-(--hover-brand) group-hover:scale-110 transition-all duration-300 shadow-lg shadow-(--brand)/30">
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
            </div>
          </div>
        </CardContent>

        {/* Bottom accent line */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-(--brand) transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
      </Card>
    </Link>
  );
};