import { useState, useEffect } from "react";
import Head from "next/head";
import Link from "next/link";
import FourCard from "@/components/Card_4";
import Card from "@/components/Card";
import CategoryTabs from "@/components/CategoryTabs";
import { SkeletonGrid } from "@/components/Loader";
import { fetchArticles } from "@/utils/api";
import { Sparkles, Compass, ArrowRight, Loader2, RefreshCw } from "lucide-react";

export default function Home({ initialArticles = [], featuredArticle = null }) {
  const [articles, setArticles] = useState(initialArticles);
  const [featured, setFeatured] = useState(featuredArticle);
  const [selectedTag, setSelectedTag] = useState("");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  // Filter by tag
  const handleSelectTag = async (tag) => {
    setSelectedTag(tag);
    setPage(1);
    setLoading(true);
    try {
      const data = await fetchArticles({ page: 1, per_page: 9, tag });
      if (tag) {
        setFeatured(data[0] || null);
        setArticles(data.slice(1));
      } else {
        setFeatured(initialArticles[0] || null);
        setArticles(initialArticles.slice(1));
      }
      setHasMore(data.length >= 8);
    } catch {
      // fallback
    } finally {
      setLoading(false);
    }
  };

  // Load more articles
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

  return (
    <>
      <Head>
        <title>MetaBlog - Next Generation Tech & Lifestyle Insights</title>
        <meta
          name="description"
          content="Explore top-tier articles, developer stories, tutorials and lifestyle insights from the global tech community."
        />
      </Head>

      <div className="space-y-12">
        {/* Hero Featured Section */}
        {featured && (
          <section className="animate-fade-in">
            <FourCard article={featured} />
          </section>
        )}

        {/* Category Filter Tabs */}
        <section className="pt-2">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
            <div className="flex items-center gap-2">
              <Compass className="w-5 h-5 text-brand-600 dark:text-brand-400" />
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                Explore by Topic
              </h2>
            </div>
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-brand-600 dark:text-brand-400 hover:gap-2 transition-all self-start sm:self-auto"
            >
              <span>Browse All Blogs</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <CategoryTabs
            selectedTag={selectedTag}
            onSelectTag={handleSelectTag}
          />
        </section>

        {/* Blog Post Grid Section */}
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-500" />
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                {selectedTag ? `Articles in #${selectedTag}` : "Latest Trending Stories"}
              </h2>
            </div>
            <span className="text-xs text-slate-400 font-medium">
              Showing {articles.length} posts
            </span>
          </div>

          {loading ? (
            <SkeletonGrid count={6} />
          ) : articles.length === 0 ? (
            <div className="text-center py-20 bg-slate-50 dark:bg-slate-900/50 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-brand-50 dark:bg-brand-950/60 text-brand-600 dark:text-brand-400 flex items-center justify-center mx-auto text-2xl">
                📭
              </div>
              <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200">
                No articles found
              </h3>
              <p className="text-sm text-slate-500 max-w-sm mx-auto">
                No articles matched the selected topic. Try switching topics or exploring all posts.
              </p>
              <button
                type="button"
                onClick={() => handleSelectTag("")}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-brand-600 text-white hover:bg-brand-500 transition"
              >
                Reset Filter
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {articles.map((blog) => (
                <Card key={blog.id} blog={blog} />
              ))}
            </div>
          )}

          {/* Load More Button */}
          {!loading && hasMore && articles.length > 0 && (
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
                    <span>Loading more posts...</span>
                  </>
                ) : (
                  <>
                    <RefreshCw className="w-4 h-4 text-brand-600" />
                    <span>Load More Stories</span>
                  </>
                )}
              </button>
            </div>
          )}
        </section>
      </div>
    </>
  );
}

export async function getStaticProps() {
  try {
    const rawArticles = await fetchArticles({ page: 1, per_page: 10 });
    const featuredArticle = rawArticles[0] || null;
    const initialArticles = rawArticles.slice(1);

    return {
      props: {
        initialArticles,
        featuredArticle,
      },
      revalidate: 1800, // Revalidate every 30 minutes (ISR)
    };
  } catch (error) {
    return {
      props: {
        initialArticles: [],
        featuredArticle: null,
      },
      revalidate: 60,
    };
  }
}
