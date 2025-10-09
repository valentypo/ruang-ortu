import { motion } from "framer-motion";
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
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
    >
      <Link to={`/videos/${_id}`}>
        <Card className="group cursor-pointer rounded-2xl overflow-hidden bg-(--surface-1) border border-(--border)
          hover:shadow-md hover:border-(--brand-light) transition-all duration-300 h-full flex flex-col">
          
          {/* Thumbnail Section */}
          <div className="relative aspect-video overflow-hidden bg-(--surface-3)">
            <motion.img
              src={thumbnail}
              alt={title}
              initial={{ scale: 1.05 }}
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="w-full h-full object-cover"
            />

            {/* Overlay Play Icon */}
            <motion.div
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 bg-black/10 backdrop-blur-[1px] flex items-center justify-center"
            >
              <motion.div
                whileHover={{ scale: 1.15 }}
                className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-(--brand) text-(--brand-contrast)
                  flex items-center justify-center shadow-md transition-transform duration-300"
              >
                <Play className="w-5 h-5 sm:w-6 sm:h-6 ml-0.5" fill="currentColor" />
              </motion.div>
            </motion.div>

            {/* Duration */}
            <div className="absolute bottom-2 right-2 bg-black/70 text-white px-2 py-0.5 rounded-md text-[10px] sm:text-xs flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {duration}
            </div>
          </div>

          {/* Info Section */}
          <CardHeader className="p-3 sm:p-4 flex-1 flex flex-col">
            <Badge
              variant="secondary"
              className="text-[10px] sm:text-xs mb-1.5 bg-(--brand)/10 text-(--brand) rounded-md w-fit px-2 py-0.5"
            >
              {category}
            </Badge>

            <CardTitle className="text-base sm:text-lg text-(--text-1) font-semibold leading-tight
              group-hover:text-(--brand-dark) transition-colors duration-200 line-clamp-2">
              {title}
            </CardTitle>

            <div className="relative mt-1 flex-1">
              <CardDescription className="text-(--text-3) text-sm sm:text-base line-clamp-2 sm:line-clamp-3 leading-snug">
                {description}
              </CardDescription>
              <div className="absolute bottom-0 left-0 right-0 h-6 bg-gradient-to-t from-[--surface-1] to-transparent pointer-events-none" />
            </div>
          </CardHeader>
        </Card>
      </Link>
    </motion.div>
  );
};