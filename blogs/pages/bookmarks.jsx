import React, { useState, useEffect } from "react";
import Head from "next/head";
import Link from "next/link";
import Card from "@/components/Card";
import { BookmarksManager } from "@/utils/api";
import { Bookmark, Trash2, ArrowLeft, Search, Sparkles } from "lucide-react";

export default function BookmarksPage() {
  const [bookmarks, setBookmarks] = useState([]);
  const [search, setSearch] = useState("");
  const [mounted, setMounted] = useState(false);

  const loadBookmarks = () => {
    const list = BookmarksManager.getAll();
    setBookmarks(list);
  };

  useEffect(() => {
    setMounted(true);
    loadBookmarks();

    const handleUpdate = () => loadBookmarks();
    window.addEventListener("bookmarks_updated", handleUpdate);
    return () => window.removeEventListener("bookmarks_updated", handleUpdate);
  }, []);

  const handleClearAll = () => {
    if (window.confirm("Are you sure you want to clear all saved articles?")) {
      localStorage.removeItem(BookmarksManager.KEY);
      window.dispatchEvent(new Event("bookmarks_updated"));
    }
  };

  const filtered = bookmarks.filter((item) => {
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return (
      item.title?.toLowerCase().includes(q) ||
      item.description?.toLowerCase().includes(q) ||
      item.user?.name?.toLowerCase().includes(q)
    );
  });

  return (
    <>
      <Head>
        <title>Saved Bookmarks | MetaBlog</title>
        <meta
          name="description"
          content="Access and read your saved articles and reading list offline on MetaBlog."
        />
      </Head>

      <div className="space-y-8 animate-fade-in pb-12">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-6">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-brand-50 dark:bg-brand-950/60 text-brand-600 dark:text-brand-400">
              <Bookmark className="w-3.5 h-3.5 fill-current" /> Reading List
            </span>
            <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">
              Saved Articles
            </h1>
            <p className="text-sm text-slate-500">
              {bookmarks.length} {bookmarks.length === 1 ? "article" : "articles"} saved for later reading
            </p>
          </div>

          {bookmarks.length > 0 && (
            <button
              type="button"
              onClick={handleClearAll}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/50 transition self-start sm:self-auto"
            >
              <Trash2 className="w-4 h-4" /> Clear All Bookmarks
            </button>
          )}
        </div>

        {/* Search within bookmarks */}
        {bookmarks.length > 0 && (
          <div className="relative max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search in your saved articles..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500/40"
            />
          </div>
        )}

        {/* Content */}
        {!mounted ? (
          <div className="py-20 text-center text-slate-400">Loading saved articles...</div>
        ) : bookmarks.length === 0 ? (
          <div className="py-24 text-center bg-slate-50 dark:bg-slate-900/40 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4 max-w-lg mx-auto">
            <div className="w-16 h-16 rounded-2xl bg-brand-50 dark:bg-brand-950/60 text-brand-600 dark:text-brand-400 flex items-center justify-center mx-auto text-3xl">
              <Bookmark className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">
              Your reading list is empty
            </h3>
            <p className="text-sm text-slate-500 px-4">
              Click the bookmark icon on any article to save it here for quick access later.
            </p>
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-semibold shadow-md shadow-brand-500/20 transition"
            >
              <Sparkles className="w-4 h-4" /> Explore Articles
            </Link>
          </div>
        ) : filtered.length === 0 ? (
          <div className="py-16 text-center text-slate-400">
            No saved articles matching "{search}".
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((item) => (
              <Card key={item.id} blog={item} />
            ))}
          </div>
        )}
      </div>
    </>
  );
}
