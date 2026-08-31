import React, { useState, useEffect } from "react";
import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import Card from "@/components/Card";
import {
  fetchArticleById,
  fetchArticles,
  formatDate,
  normalizeTags,
  BookmarksManager,
} from "@/utils/api";
import {
  Clock,
  Heart,
  MessageSquare,
  Bookmark,
  ArrowLeft,
  Twitter,
  Linkedin,
  Link2,
  Check,
  Sparkles,
  ExternalLink,
} from "lucide-react";

export default function BlogDetail({ article, relatedArticles = [] }) {
  const router = useRouter();
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isSaved, setIsSaved] = useState(false);
  const [copied, setCopied] = useState(false);

  // Fallback state
  if (router.isFallback) {
    return (
      <div className="py-32 flex flex-col items-center justify-center text-slate-400 space-y-4">
        <div className="w-10 h-10 border-4 border-brand-500 border-t-transparent rounded-full animate-spin" />
        <p className="text-sm font-medium">Loading article...</p>
      </div>
    );
  }

  if (!article) {
    return (
      <div className="py-28 text-center space-y-4 max-w-md mx-auto">
        <div className="text-5xl">📄</div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          Article Not Found
        </h1>
        <p className="text-sm text-slate-500">
          The requested article may have been removed or is temporarily unavailable.
        </p>
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-600 text-white text-xs font-semibold hover:bg-brand-500 transition"
        >
          <ArrowLeft className="w-4 h-4" /> Back to all articles
        </Link>
      </div>
    );
  }

  // Reading progress
  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const currentProgress = (window.scrollY / totalHeight) * 100;
        setScrollProgress(Math.min(100, Math.max(0, currentProgress)));
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Check saved state
  useEffect(() => {
    if (article?.id) {
      setIsSaved(BookmarksManager.isBookmarked(article.id));
    }
  }, [article?.id]);

  const handleToggleBookmark = () => {
    const nextSaved = BookmarksManager.toggle(article);
    setIsSaved(nextSaved);
  };

  const handleCopyLink = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const tags = normalizeTags(article);
  const currentUrl = typeof window !== "undefined" ? window.location.href : article.url || "";
  const shareText = encodeURIComponent(`Check out this article: "${article.title}" on MetaBlog`);
  const coverImg = article.cover_image || article.social_image;

  return (
    <>
      <Head>
        <title>{`${article.title} | MetaBlog`}</title>
        <meta name="description" content={article.description || article.title} />
        <meta property="og:title" content={article.title} />
        <meta property="og:description" content={article.description || article.title} />
        {coverImg && <meta property="og:image" content={coverImg} />}
      </Head>

      {/* Reading Progress Top Bar */}
      <div className="fixed top-0 left-0 right-0 h-1 z-50 bg-transparent">
        <div
          className="h-full bg-gradient-to-r from-brand-600 via-violet-500 to-indigo-400 transition-all duration-75"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <article className="max-w-4xl mx-auto space-y-8 animate-fade-in pb-12">
        {/* Back Link & Breadcrumb */}
        <div className="flex items-center justify-between pt-2">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500 hover:text-brand-600 dark:hover:text-brand-400 transition"
          >
            <ArrowLeft className="w-4 h-4" /> Back to articles
          </Link>
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <span>{article.reading_time_minutes || 3} min read</span>
            <span>•</span>
            <span>{formatDate(article.published_at || article.created_at)}</span>
          </div>
        </div>

        {/* Tags */}
        {tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <Link
                key={tag}
                href={`/blog?tag=${tag}`}
                className="px-3 py-1 rounded-full text-xs font-semibold bg-brand-50 dark:bg-brand-950/60 text-brand-600 dark:text-brand-400 hover:bg-brand-100 transition"
              >
                #{tag}
              </Link>
            ))}
          </div>
        )}

        {/* Title */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
          {article.title}
        </h1>

        {/* Author Card & Actions Bar */}
        <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {article.user?.profile_image ? (
              <img
                src={article.user.profile_image}
                alt={article.user.name}
                className="w-12 h-12 rounded-full ring-2 ring-brand-500/30 object-cover"
              />
            ) : (
              <div className="w-12 h-12 rounded-full bg-brand-600 text-white font-bold flex items-center justify-center text-lg">
                {(article.user?.name || "A")[0]}
              </div>
            )}
            <div>
              <p className="text-base font-bold text-slate-900 dark:text-slate-100">
                {article.user?.name || "Author"}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Published on {formatDate(article.published_at || article.created_at)}
              </p>
            </div>
          </div>

          {/* Social Share & Bookmark Actions */}
          <div className="flex items-center gap-2 self-end sm:self-auto">
            {/* Bookmark Action */}
            <button
              type="button"
              onClick={handleToggleBookmark}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition border ${
                isSaved
                  ? "bg-brand-600 text-white border-brand-600 shadow-md shadow-brand-500/20"
                  : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:bg-slate-100"
              }`}
            >
              <Bookmark className={`w-4 h-4 ${isSaved ? "fill-current" : ""}`} />
              <span>{isSaved ? "Saved" : "Save"}</span>
            </button>

            {/* Twitter Share */}
            <a
              href={`https://twitter.com/intent/tweet?text=${shareText}&url=${encodeURIComponent(currentUrl)}`}
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-xl bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:text-brand-500 hover:scale-105 transition"
              title="Share to Twitter"
            >
              <Twitter className="w-4 h-4" />
            </a>

            {/* LinkedIn Share */}
            <a
              href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(currentUrl)}`}
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-xl bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:text-brand-500 hover:scale-105 transition"
              title="Share to LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>

            {/* Copy Link button */}
            <button
              type="button"
              onClick={handleCopyLink}
              className="p-2 rounded-xl bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:text-brand-500 hover:scale-105 transition relative"
              title="Copy link"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Link2 className="w-4 h-4" />}
              {copied && (
                <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded bg-slate-900 text-white text-[10px] whitespace-nowrap shadow">
                  Copied!
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Cover Image Banner */}
        {coverImg && (
          <div className="relative rounded-3xl overflow-hidden shadow-xl border border-slate-200 dark:border-slate-800 max-h-[460px] bg-slate-100 dark:bg-slate-900">
            <img
              src={coverImg}
              alt={article.title}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
          </div>
        )}

        {/* Article HTML Content */}
        <div className="pt-4">
          <div
            className="blog-content prose dark:prose-invert max-w-none"
            dangerouslySetInnerHTML={{ __html: article.body_html || "<p>Content not available</p>" }}
          />
        </div>

        {/* Footer Article Info & dev.to source */}
        <div className="pt-8 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500">
          <div className="flex items-center gap-4">
            {article.positive_reactions_count > 0 && (
              <span className="flex items-center gap-1.5 text-rose-500 font-semibold">
                <Heart className="w-4 h-4 fill-current" /> {article.positive_reactions_count} Reactions
              </span>
            )}
            {article.comments_count > 0 && (
              <span className="flex items-center gap-1.5 text-slate-500 font-medium">
                <MessageSquare className="w-4 h-4" /> {article.comments_count} Comments
              </span>
            )}
          </div>

          <a
            href={article.url || `https://dev.to/${article.user?.username}/${article.slug}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold transition"
          >
            <span>Read on dev.to source</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Related Articles Section */}
        {relatedArticles.length > 0 && (
          <section className="pt-12 space-y-6">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-brand-600 dark:text-brand-400" />
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                Related Articles You May Enjoy
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedArticles.map((item) => (
                <Card key={item.id} blog={item} />
              ))}
            </div>
          </section>
        )}
      </article>
    </>
  );
}

export async function getStaticPaths() {
  try {
    const articles = await fetchArticles({ page: 1, per_page: 8 });
    const paths = articles.map((art) => ({
      params: { id: String(art.id) },
    }));

    return {
      paths,
      fallback: "blocking",
    };
  } catch {
    return {
      paths: [],
      fallback: "blocking",
    };
  }
}

export async function getStaticProps({ params }) {
  try {
    const rawId = String(params.id);
    const numericId = parseInt(rawId.split(/[^0-9]/)[0] || rawId, 10);

    const article = await fetchArticleById(numericId || rawId);
    if (!article) {
      return { notFound: true, revalidate: 60 };
    }

    const primaryTag = normalizeTags(article)?.[0] || "";
    let relatedArticles = [];
    if (primaryTag) {
      try {
        const related = await fetchArticles({ page: 1, per_page: 4, tag: primaryTag });
        relatedArticles = related.filter((item) => String(item.id) !== String(article.id)).slice(0, 3);
      } catch {
        relatedArticles = [];
      }
    }

    return {
      props: {
        article,
        relatedArticles,
      },
      revalidate: 3600, // Revalidate every hour
    };
  } catch (error) {
    return { notFound: true, revalidate: 60 };
  }
}
