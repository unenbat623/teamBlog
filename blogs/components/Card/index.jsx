import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Bookmark, Clock, Heart, MessageSquare, ArrowUpRight } from "lucide-react";
import { formatDate, BookmarksManager } from "@/utils/api";

export default function Card({ blog }) {
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    if (blog?.id) {
      setIsSaved(BookmarksManager.isBookmarked(blog.id));
    }
  }, [blog?.id]);

  if (!blog) return null;

  const handleBookmark = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const saved = BookmarksManager.toggle(blog);
    setIsSaved(saved);
  };

  const coverImg = blog.cover_image || blog.social_image || "/women.avif";
  const primaryTag = blog.tag_list?.[0] || blog.type_of || "Article";

  return (
    <div className="group relative flex flex-col h-full rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800/90 overflow-hidden shadow-xs hover:shadow-xl hover:shadow-brand-500/5 hover:-translate-y-1 transition-all duration-300">
      {/* Cover Image */}
      <Link href={`/blog/${blog.id}`} className="relative h-52 w-full overflow-hidden bg-slate-100 dark:bg-slate-800 block">
        <img
          src={coverImg}
          alt={blog.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
          onError={(e) => {
            e.currentTarget.src = "/women.avif";
          }}
        />

        {/* Primary Tag Badge */}
        <div className="absolute top-3.5 left-3.5 z-10">
          <span className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white/90 dark:bg-slate-900/90 text-brand-600 dark:text-brand-400 backdrop-blur-md shadow-xs border border-white/20 capitalize">
            #{primaryTag}
          </span>
        </div>

        {/* Bookmark Quick Action Button */}
        <button
          type="button"
          onClick={handleBookmark}
          className={`absolute top-3.5 right-3.5 z-10 p-2 rounded-xl backdrop-blur-md transition shadow-xs ${
            isSaved
              ? "bg-brand-600 text-white shadow-md shadow-brand-500/30 scale-105"
              : "bg-white/80 dark:bg-slate-900/80 text-slate-600 dark:text-slate-300 hover:text-brand-600 dark:hover:text-brand-400 hover:scale-110"
          }`}
          title={isSaved ? "Remove from bookmarks" : "Save article"}
        >
          <Bookmark className={`w-4 h-4 ${isSaved ? "fill-current" : ""}`} />
        </button>
      </Link>

      {/* Content Area */}
      <div className="flex flex-1 flex-col p-5 justify-between gap-4">
        <div className="space-y-2.5">
          {/* Title */}
          <Link href={`/blog/${blog.id}`} className="block group/title">
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 group-hover/title:text-brand-600 dark:group-hover/title:text-brand-400 transition-colors line-clamp-2 leading-snug">
              {blog.title}
            </h3>
          </Link>

          {/* Description */}
          {blog.description && (
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
              {blog.description}
            </p>
          )}
        </div>

        {/* Author & Stats Footer */}
        <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between mt-auto">
          {/* Author */}
          <div className="flex items-center gap-2.5 min-w-0">
            {blog.user?.profile_image ? (
              <img
                src={blog.user.profile_image}
                alt={blog.user.name || "Author"}
                className="w-7 h-7 rounded-full ring-1 ring-slate-200 dark:ring-slate-700 object-cover shrink-0"
              />
            ) : (
              <div className="w-7 h-7 rounded-full bg-brand-500 text-white text-xs font-bold flex items-center justify-center shrink-0">
                {(blog.user?.name || "A")[0]}
              </div>
            )}
            <div className="truncate">
              <p className="text-xs font-medium text-slate-800 dark:text-slate-200 truncate">
                {blog.user?.name || "Author"}
              </p>
              <p className="text-[11px] text-slate-400">
                {formatDate(blog.published_at || blog.created_at)}
              </p>
            </div>
          </div>

          {/* Stats */}
          <div className="flex items-center gap-3 text-xs text-slate-400 shrink-0">
            {blog.reading_time_minutes && (
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {blog.reading_time_minutes}m
              </span>
            )}
            {blog.positive_reactions_count > 0 && (
              <span className="flex items-center gap-1 text-rose-500">
                <Heart className="w-3.5 h-3.5 fill-current" />
                {blog.positive_reactions_count}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
