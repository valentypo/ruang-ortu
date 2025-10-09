import { Search } from "lucide-react";

interface SearchBarProps {
  placeholder?: string;
  searchQuery: string;
  setSearchQuery: (value: string) => void;
  className?: string;
}

export const SearchBar = ({
  placeholder = "Cari sesuatu...",
  searchQuery,
  setSearchQuery,
  className = "",
}: SearchBarProps) => {
  return (
    <div className={`relative w-full mb-8 ${className}`}>
      <Search className="absolute left-3 top-3 w-5 h-5 text-(--muted)" />
      <input
        type="text"
        placeholder={placeholder}
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="w-full pl-10 pr-4 py-2 rounded-lg border border-(--border)
          bg-(--surface) text-(--foreground) placeholder-(--muted)
          focus:outline-none focus:ring-2 focus:ring-(--brand)
          transition-all duration-200"
      />
    </div>
  );
};