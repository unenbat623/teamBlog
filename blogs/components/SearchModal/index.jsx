import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/router";
import Link from "next/link";
import { Search, X, BookOpen, ArrowRight, Loader2 } from "lucide-react";
import { fetchArticles, formatDate } from "@/utils/api";

export default function SearchModal({ isOpen, onClose }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
      setQuery("");
      setResults([]);
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const data = await fetchArticles({ per_page: 6, tag: query.trim() });
        // Also client filter if needed
        setResults(data || []);
      } catch {
        setResults([]);
      } finally {
        setLoading(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    onClose();
    router.push(`/blog?search=${encodeURIComponent(query.trim())}`);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4">
      <div
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      <div className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden z-10 animate-slide-up">
        {/* Header Search input */}
        <form onSubmit={handleSubmit} className="flex items-center px-4 border-b border-slate-200 dark:border-slate-800">
          <Search className="w-5 h-5 text-slate-400 mr-3 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles, tags, or topics (e.g. react, ai, python)..."
            className="w-full py-4 text-base bg-transparent text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="p-1 rounded-md text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 mr-2"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="text-xs font-semibold px-2 py-1 bg-slate-100 dark:bg-slate-800 text-slate-500 rounded border border-slate-200 dark:border-slate-700"
          >
            ESC
          </button>
        </form>

        {/* Search Results Area */}
        <div className="max-h-96 overflow-y-auto p-4">
          {loading && (
            <div className="flex items-center justify-center py-10 text-slate-400 gap-2">
              <Loader2 className="w-5 h-5 animate-spin text-brand-500" />
              <span>Searching articles...</span>
            </div>
          )}

          {!loading && query && results.length === 0 && (
            <div className="text-center py-10">
              <p className="text-slate-500 dark:text-slate-400 text-sm">
                No matching articles found for "{query}".
              </p>
              <button
                type="button"
                onClick={handleSubmit}
                className="mt-3 text-xs font-semibold text-brand-600 dark:text-brand-400 hover:underline"
              >
                Search all blogs →
              </button>
            </div>
          )}

          {!loading && results.length > 0 && (
            <div className="space-y-2">
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 px-2 mb-2">
                Articles ({results.length})
              </div>
              {results.map((item) => (
                <Link
                  key={item.id}
                  href={`/blog/${item.id}`}
                  onClick={onClose}
                  className="flex items-start gap-3 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/60 transition group"
                >
                  <div className="p-2 rounded-lg bg-brand-50 dark:bg-brand-950/50 text-brand-600 dark:text-brand-400 shrink-0 mt-0.5">
                    <BookOpen className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-medium text-slate-900 dark:text-slate-100 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition line-clamp-1">
                      {item.title}
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1 mt-0.5">
                      {item.description || "Read full article on MetaBlog"}
                    </p>
                    <div className="flex items-center gap-2 mt-1.5 text-[11px] text-slate-400">
                      <span>{item.user?.name}</span>
                      <span>•</span>
                      <span>{formatDate(item.published_at || item.created_at)}</span>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-brand-500 self-center shrink-0 transition" />
                </Link>
              ))}
            </div>
          )}

          {!query && (
            <div className="py-6 px-2">
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
                Quick Category Suggestions
              </div>
              <div className="flex flex-wrap gap-2">
                {["react", "nextjs", "javascript", "python", "ai", "webdev", "css"].map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => {
                      onClose();
                      router.push(`/blog?tag=${tag}`);
                    }}
                    className="px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 hover:bg-brand-50 hover:text-brand-600 dark:hover:bg-brand-950 dark:hover:text-brand-300 transition text-slate-600 dark:text-slate-300"
                  >
                    #{tag}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-3 bg-slate-50 dark:bg-slate-950/60 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500">
          <span>Press <kbd className="px-1.5 py-0.5 bg-white dark:bg-slate-800 rounded border border-slate-200 dark:border-slate-700">Enter</kbd> to search all posts</span>
          <button
            type="button"
            onClick={handleSubmit}
            className="text-brand-600 dark:text-brand-400 font-semibold hover:underline"
          >
            View all results
          </button>
        </div>
      </div>
    </div>
  );
}
