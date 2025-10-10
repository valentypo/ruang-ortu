import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";
import { BookOpen, Clock, Calendar } from "lucide-react";

interface ArticleCardProps {
  _id: string;
  title: string;
  category: string;
  readingTime: string;
  uploadedAt: string;
  sourceUrl: string;
}

export const ArticleCard = ({
  _id,
  title,
  category,
  readingTime,
  uploadedAt,
  sourceUrl,
}: ArticleCardProps) => {
  return (
    <a
      href={sourceUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="block"
    >
      <Card className="group cursor-pointer rounded-2xl overflow-hidden bg-(--surface) border border-(--border) hover:shadow-md hover:translate-y-[-2px] transition-all duration-300 h-full flex flex-col">
        <CardHeader>
          {/* Top Row: Category + Reading Time */}
          <div className="flex items-center justify-between mb-2">
            {/* Pill-style Category */}
            <span className="inline-block bg-purple-100 text-purple-700 text-xs font-medium px-3 py-1 rounded-full">
              {category}
            </span>

            <span className="text-xs text-(--muted) flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {readingTime}
            </span>
          </div>

          {/* Title */}
          <CardTitle className="text-lg font-semibold text-(--foreground) group-hover:text-(--brand) transition-colors leading-snug">
            {title}
          </CardTitle>

          {/* Date (formatted) */}
          <CardDescription className="mt-2 flex items-center gap-1 text-sm text-(--muted)">
            <Calendar className="w-4 h-4 text-(--brand-muted)" />
            {new Date(uploadedAt).toLocaleDateString("id-ID", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </CardDescription>
        </CardHeader>

        <CardContent className="mt-auto pt-2">
          {/* Bottom row: Read link */}
          <div className="flex justify-end items-center gap-1 text-(--brand) group-hover:gap-2 transition-all text-sm font-medium">
            <BookOpen className="w-4 h-4" />
            <span>Baca</span>
          </div>
        </CardContent>
      </Card>
    </a>
  );
};