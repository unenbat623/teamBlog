import React from "react";
import Head from "next/head";
import Link from "next/link";
import { Home, Compass, ArrowLeft, Sparkles } from "lucide-react";

export default function Custom404() {
  return (
    <>
      <Head>
        <title>Page Not Found | MetaBlog</title>
      </Head>

      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4 py-16 animate-fade-in space-y-6">
        <div className="relative">
          <div className="text-8xl sm:text-9xl font-extrabold tracking-widest text-slate-200 dark:text-slate-800 select-none">
            404
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="px-4 py-1.5 rounded-full text-xs font-bold bg-brand-600 text-white shadow-lg shadow-brand-500/30">
              Page Not Found
            </span>
          </div>
        </div>

        <div className="max-w-md space-y-2">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            Lost in Cyberspace?
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            The page you are looking for might have been moved, renamed, or doesn't exist anymore.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-semibold shadow-md shadow-brand-500/20 transition"
          >
            <Home className="w-4 h-4" /> Back to Home
          </Link>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold border border-slate-200 dark:border-slate-700 transition"
          >
            <Compass className="w-4 h-4" /> Explore Blogs
          </Link>
        </div>
      </div>
    </>
  );
}
