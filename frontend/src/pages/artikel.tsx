import { useEffect, useState, useMemo } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { SearchBar } from "../components/search-bar";
import { SmartPagination } from "../components/smart-pagination";
import api from "../../api/api";
import { ArticleCard } from "../components/articles/article-card";

const ArticlesPage = () => {
  const [articles, setArticles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const navigate = useNavigate();
  const location = useLocation();

  const searchParams = new URLSearchParams(location.search);
  const queryParam = searchParams.get("query") || "";

  const [searchQuery, setSearchQuery] = useState(queryParam);
  const [currentPage, setCurrentPage] = useState(1);

  const articlesPerPage = 9;

  // Reset to first page when search changes
  useEffect(() => {
    setCurrentPage(1);
  }, [queryParam]);

  const totalPages = Math.ceil(
    (articles.filter((a) =>
      a.title.toLowerCase().includes(queryParam.toLowerCase())
    ).length || 1) / articlesPerPage
  );

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages || 1);
    }
  }, [totalPages, currentPage]);

  // Shuffle helper
  const shuffleArray = (array: any[]) => {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  };

  // Fetch from backend
  useEffect(() => {
    const fetchArticles = async () => {
      try {
        const res = await api.get("/api/artikel");
        const shuffledData = shuffleArray(res.data);
        setArticles(shuffledData);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchArticles();
  }, []);

  const handleSearch = () => {
    if (searchQuery.trim()) {
      navigate(`?query=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      navigate("/artikel");
    }
  };

  // Filtered and paginated data
  const filteredArticles = useMemo(() => {
    return articles.filter((a) =>
      a.title.toLowerCase().includes(queryParam.toLowerCase())
    );
  }, [articles, queryParam]);

  const startIndex = (currentPage - 1) * articlesPerPage;
  const currentArticles = filteredArticles.slice(
    startIndex,
    startIndex + articlesPerPage
  );

  if (loading)
    return (
      <div className="text-center py-20 text-(--muted)">
        Loading...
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
          Artikel Parenting
        </h1>
        <p className="text-(--muted)">
          Bacaan singkat dan informatif seputar tumbuh kembang anak
        </p>
      </div>

      {/* Search */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSearch();
        }}
      >
        <SearchBar
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          placeholder="Cari artikel parenting..."
        />
      </form>

      {/* Results Info */}
      {queryParam && (
        <p className="text-(--muted) mb-6">
          Menampilkan hasil untuk:{" "}
          <span className="text-(--brand) font-semibold">"{queryParam}"</span>
        </p>
      )}

      {/* Article Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
        {currentArticles.length > 0 ? (
          currentArticles.map((article) => (
            <ArticleCard key={article._id} {...article} />
          ))
        ) : (
          <p className="text-center text-(--muted) col-span-full">
            {queryParam
              ? `Tidak ada artikel yang cocok dengan "${queryParam}".`
              : "Belum ada artikel tersedia."}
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

export default ArticlesPage;