import { useState, useEffect } from "react";
import Head from "next/head";
import { useRouter } from "next/router";
import Card from "@/components/Card";
import { SkeletonGrid } from "@/components/Loader";
import { fetchArticles, POPULAR_TAGS } from "@/utils/api";
import { Search, X, SlidersHorizontal, Loader2, Sparkles, RefreshCw } from "lucide-react";

export default function BlogListing({ initialArticles = [] }) {
  const router = useRouter();
  const { tag: queryTag, search: querySearch } = router.query;

  const [articles, setArticles] = useState(initialArticles);
  const [selectedTag, setSelectedTag] = useState(queryTag || "");
  const [searchQuery, setSearchQuery] = useState(querySearch || "");
  const [sortBy, setSortBy] = useState("latest"); // 'latest' | 'reactions' | 'reading_time'
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  // Sync URL query params
  useEffect(() => {
    if (queryTag !== undefined) setSelectedTag(queryTag || "");
    if (querySearch !== undefined) setSearchQuery(querySearch || "");
  }, [queryTag, querySearch]);

  // Load articles when tag changes
  useEffect(() => {
    let isMounted = true;
    const loadByFilter = async () => {
      setLoading(true);
      setPage(1);
      try {
        const data = await fetchArticles({
          page: 1,
          per_page: 9,
          tag: selectedTag,
        });
        if (isMounted) {
          setArticles(data || []);
          setHasMore((data || []).length >= 9);
        }
      } catch {
        if (isMounted) setArticles([]);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    loadByFilter();
    return () => {
      isMounted = false;
    };
  }, [selectedTag]);

  // Client-side filtering & sorting
  const filteredArticles = articles
    .filter((art) => {
      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase();
      const titleMatch = art.title?.toLowerCase().includes(q);
      const descMatch = art.description?.toLowerCase().includes(q);
      const tagMatch = art.tag_list?.some((t) => t.toLowerCase().includes(q));
      return titleMatch || descMatch || tagMatch;
    })
    .sort((a, b) => {
      if (sortBy === "reactions") {
        return (b.positive_reactions_count || 0) - (a.positive_reactions_count || 0);
      }
      if (sortBy === "reading_time") {
        return (b.reading_time_minutes || 0) - (a.reading_time_minutes || 0);
      }
      return new Date(b.published_at || b.created_at) - new Date(a.published_at || a.created_at);
    });

  // Load More pagination
  const handleLoadMore = async () => {
    const nextPage = page + 1;
    setLoadingMore(true);
    try {
      const data = await fetchArticles({
        page: nextPage,
        per_page: 9,
        tag: selectedTag,
      });
      if (!data || data.length === 0) {
        setHasMore(false);
      } else {
        setArticles((prev) => [...prev, ...data]);
        setPage(nextPage);
        if (data.length < 9) setHasMore(false);
      }
    } catch {
      setHasMore(false);
    } finally {
      setLoadingMore(false);
    }
  };

  const handleTagClick = (tagVal) => {
    setSelectedTag(tagVal);
    router.push(tagVal ? `/blog?tag=${tagVal}` : "/blog", undefined, { shallow: true });
  };

  return (
    <>
      <Head>
        <title>
          {selectedTag ? `#${selectedTag} Articles` : "Explore All Blog Posts"} | MetaBlog
        </title>
        <meta
          name="description"
          content="Browse through our comprehensive directory of technical articles, deep dives, tutorials, and lifestyle stories."
        />
      </Head>

      <div className="space-y-8 animate-fade-in">
        {/* Header Title */}
        <div className="text-center max-w-2xl mx-auto space-y-3 pt-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-brand-50 dark:bg-brand-950/60 text-brand-600 dark:text-brand-400">
            <Sparkles className="w-3.5 h-3.5" /> All Stories
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Discover Articles & Insights
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
            Search across hundreds of curated developer tutorials, tech breakthroughs, and best practices.
          </p>
        </div>

        {/* Controls Bar: Search + Tag Filters + Sorting */}
        <div className="p-4 sm:p-6 rounded-3xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-4">
          {/* Search row */}
          <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
            <div className="relative w-full sm:max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter by title, keywords or author..."
                className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500/40"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Sort Filter */}
            <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
              <SlidersHorizontal className="w-4 h-4 text-slate-400 shrink-0" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500/40"
              >
                <option value="latest">Sort: Most Recent</option>
                <option value="reactions">Sort: Top Reactions</option>
                <option value="reading_time">Sort: Reading Time</option>
              </select>
            </div>
          </div>

          {/* Tags Chips */}
          <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-200/80 dark:border-slate-800/80">
            {POPULAR_TAGS.map((tag) => {
              const isActive = selectedTag === tag.value;
              return (
                <button
                  key={tag.label}
                  type="button"
                  onClick={() => handleTagClick(tag.value)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
                    isActive
                      ? "bg-brand-600 text-white shadow-xs"
                      : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200/80 dark:border-slate-700/80"
                  }`}
                >
                  {tag.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Results Header */}
        <div className="flex items-center justify-between text-xs sm:text-sm text-slate-500">
          <div>
            Showing <span className="font-semibold text-slate-900 dark:text-slate-100">{filteredArticles.length}</span> articles
            {selectedTag && <span> in <span className="text-brand-600 font-semibold">#{selectedTag}</span></span>}
            {searchQuery && <span> matching "<span className="text-brand-600 font-semibold">{searchQuery}</span>"</span>}
          </div>
          {(selectedTag || searchQuery) && (
            <button
              type="button"
              onClick={() => {
                setSelectedTag("");
                setSearchQuery("");
                router.push("/blog", undefined, { shallow: true });
              }}
              className="text-xs font-semibold text-brand-600 hover:underline"
            >
              Clear filters
            </button>
          )}
        </div>

        {/* Articles Grid */}
        {loading ? (
          <SkeletonGrid count={9} />
        ) : filteredArticles.length === 0 ? (
          <div className="text-center py-24 bg-slate-50 dark:bg-slate-900/50 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-brand-50 dark:bg-brand-950/60 text-brand-600 dark:text-brand-400 flex items-center justify-center mx-auto text-3xl">
              🔍
            </div>
            <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200">
              No matching articles found
            </h3>
            <p className="text-sm text-slate-500 max-w-md mx-auto">
              We couldn't find any articles matching your search criteria. Try a different keyword or browse all topics.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedTag("");
                setSearchQuery("");
              }}
              className="px-5 py-2.5 rounded-xl text-xs font-semibold bg-brand-600 text-white hover:bg-brand-500 transition"
            >
              Show All Articles
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArticles.map((blog) => (
              <Card key={blog.id} blog={blog} />
            ))}
          </div>
        )}

        {/* Load More Button */}
        {!loading && hasMore && filteredArticles.length > 0 && (
          <div className="pt-8 flex justify-center">
            <button
              type="button"
              onClick={handleLoadMore}
              disabled={loadingMore}
              className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 font-semibold text-sm hover:bg-slate-50 dark:hover:bg-slate-800 shadow-sm hover:shadow-md transition-all active:scale-95 disabled:opacity-60"
            >
              {loadingMore ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-brand-600" />
                  <span>Loading more articles...</span>
                </>
              ) : (
                <>
                  <RefreshCw className="w-4 h-4 text-brand-600" />
                  <span>Load More Articles</span>
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </>
  );
}

export async function getStaticProps() {
  try {
    const initialArticles = await fetchArticles({ page: 1, per_page: 9 });
    return {
      props: { initialArticles },
      revalidate: 1800,
    };
  } catch (error) {
    return {
      props: { initialArticles: [] },
      revalidate: 60,
    };
  }
}
