import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";
import { BookOpen, Clock, Calendar, ArrowUpRight, Sparkles, TagIcon, InfoIcon } from "lucide-react";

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
      className="block group"
    >
      <Card className="relative cursor-pointer rounded-3xl overflow-hidden bg-(--surface-1) border-2 border-(--border) hover:border-(--brand-light) hover:shadow-2xl hover:shadow-(--brand)/10 hover:translate-y-[-4px] transition-all duration-500 h-full flex flex-col">
        {/* Subtle Background Effects */}
        <div className="absolute inset-0 bg-(--brand-light)/0 group-hover:bg-(--brand-light)/20 transition-all duration-500 pointer-events-none" />
        <div className="absolute top-0 right-0 w-32 h-32 bg-(--brand-light) opacity-30 blur-3xl rounded-full group-hover:scale-150 transition-transform duration-700 pointer-events-none" />
        
        {/* Shimmer Effect */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-(--surface-1)/80" />
        </div>

        <CardHeader className="relative z-10 pb-4">
          {/* Top Row: Category + Reading Time */}
          <div className="flex items-center justify-between mb-4">
            {/* Enhanced Category Badge */}
            <span className="relative inline-flex items-center gap-1.5 bg-(--accent-3) text-(--brand-contrast) text-xs font-semibold px-4 py-1.5 rounded-full shadow-lg shadow-(--brand)/25 group-hover:shadow-(--brand)/40 group-hover:scale-105 transition-all duration-300">
              <InfoIcon className="w-3 h-3" />
              {category}
            </span>

            <span className="text-xs text-(--text-3) flex items-center gap-1.5 bg-(--surface-2) px-3 py-1.5 rounded-full font-medium group-hover:bg-(--surface-3) transition-colors">
              <Clock className="w-3.5 h-3.5" />
              {readingTime}
            </span>
          </div>

          {/* Title with enhanced styling */}
          <CardTitle className="text-xl font-bold text-(--text-1) group-hover:text-(--brand) transition-colors duration-300 leading-tight mb-3 line-clamp-2">
            {title}
          </CardTitle>

          {/* Date with icon */}
          <div className="flex items-center gap-2 text-sm text-(--text-3) font-medium">
            <span className="flex items-center gap-1.5 bg-(--brand-light) px-3 py-1.5 rounded-full">
              <Calendar className="w-3.5 h-3.5 text-(--brand)" />
              <span>
                {new Date(uploadedAt).toLocaleDateString("id-ID", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </span>
            </span>
          </div>
        </CardHeader>

        <CardContent className="relative z-10 mt-auto pt-0 pb-6">
          {/* Enhanced CTA */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-(--brand) font-semibold text-sm group-hover:text-(--hover-brand) transition-colors">
              <BookOpen className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
              <span>Baca Artikel</span>
            </div>
            
            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-(--brand) text-(--brand-contrast) group-hover:bg-(--hover-brand) group-hover:scale-110 transition-all duration-300 shadow-lg shadow-(--brand)/30">
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
            </div>
          </div>
        </CardContent>

        {/* Bottom accent line */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-(--brand) transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
      </Card>
    </a>
  );
};