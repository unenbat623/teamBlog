import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Sparkles, Clock, Heart, ArrowRight, Bookmark } from "lucide-react";
import { formatDate, BookmarksManager, normalizeTags } from "@/utils/api";

export default function FourCard({ article }) {
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    if (article?.id) {
      setIsSaved(BookmarksManager.isBookmarked(article.id));
    }
  }, [article?.id]);

  if (!article) return null;

  const handleBookmark = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const saved = BookmarksManager.toggle(article);
    setIsSaved(saved);
  };

  const coverImg = article.cover_image || article.social_image || "/women.avif";
  const tags = normalizeTags(article);
  const primaryTag = tags[0] || "Featured";

  return (
    <div className="relative group overflow-hidden rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl transition-all duration-300">
      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[400px]">
        {/* Left / Top Cover Image */}
        <div className="lg:col-span-7 relative h-64 sm:h-80 lg:h-auto overflow-hidden bg-slate-950">
          <img
            src={coverImg}
            alt={article.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            onError={(e) => {
              e.currentTarget.src = "/women.avif";
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-slate-950 via-slate-950/50 to-transparent" />

          {/* Floating Badges */}
          <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-brand-600 text-white shadow-lg shadow-brand-600/30">
              <Sparkles className="w-3.5 h-3.5" /> Featured Spotlight
            </span>
            <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-black/60 text-slate-200 backdrop-blur-md capitalize">
              #{primaryTag}
            </span>
          </div>
        </div>

        {/* Right Content */}
        <div className="lg:col-span-5 flex flex-col justify-between p-6 sm:p-8 lg:p-10 text-white z-10">
          <div className="space-y-4">
            {/* Meta Top Info */}
            <div className="flex items-center justify-between text-xs text-slate-400">
              <div className="flex items-center gap-2 font-medium">
                <Clock className="w-3.5 h-3.5 text-brand-400" />
                <span>{article.reading_time_minutes || 3} min read</span>
                <span>•</span>
                <span>{formatDate(article.published_at || article.created_at)}</span>
              </div>

              {/* Bookmark Button */}
              <button
                type="button"
                onClick={handleBookmark}
                className={`p-2 rounded-xl backdrop-blur-md transition ${
                  isSaved
                    ? "bg-brand-600 text-white shadow-md shadow-brand-500/20"
                    : "bg-white/10 text-slate-300 hover:text-white hover:bg-white/20"
                }`}
                title={isSaved ? "Saved in bookmarks" : "Save article"}
              >
                <Bookmark className={`w-4 h-4 ${isSaved ? "fill-current" : ""}`} />
              </button>
            </div>

            {/* Title */}
            <Link href={`/blog/${article.id}`} className="block group/hero">
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white group-hover/hero:text-brand-400 transition-colors leading-tight line-clamp-3">
                {article.title}
              </h2>
            </Link>

            {/* Description */}
            {article.description && (
              <p className="text-xs sm:text-sm text-slate-300 line-clamp-3 leading-relaxed">
                {article.description}
              </p>
            )}
          </div>

          {/* Bottom Author & CTA */}
          <div className="pt-6 mt-6 border-t border-slate-800/90 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              {article.user?.profile_image ? (
                <img
                  src={article.user.profile_image}
                  alt={article.user.name || "Author"}
                  className="w-10 h-10 rounded-full ring-2 ring-brand-500/40 object-cover shrink-0"
                />
              ) : (
                <div className="w-10 h-10 rounded-full bg-brand-600 text-white font-bold flex items-center justify-center shrink-0">
                  {(article.user?.name || "A")[0]}
                </div>
              )}
              <div className="truncate">
                <p className="text-sm font-semibold text-white truncate">
                  {article.user?.name || "Author"}
                </p>
                <p className="text-xs text-slate-400 truncate">
                  @{article.user?.username || "developer"}
                </p>
              </div>
            </div>

            <Link
              href={`/blog/${article.id}`}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs sm:text-sm font-semibold shadow-md shadow-brand-500/20 transition-all shrink-0 group-hover:gap-3"
            >
              <span>Read Story</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
