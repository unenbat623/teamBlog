import React, { useState } from "react";
import Link from "next/link";
import {
  Github,
  Twitter,
  Linkedin,
  Instagram,
  Mail,
  ArrowRight,
  CheckCircle,
} from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email || !email.includes("@")) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-950/90 transition-colors mt-20">
      {/* Top Newsletter CTA */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-12 border-b border-slate-200/80 dark:border-slate-800/80">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-600 via-brand-600 to-violet-600 p-8 sm:p-12 text-white shadow-xl shadow-brand-500/10">
          <div className="relative z-10 max-w-2xl space-y-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-white/20 backdrop-blur-sm">
              ✨ Weekly Tech Digest
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Stay ahead in software engineering & web development
            </h2>
            <p className="text-sm text-brand-100 max-w-lg leading-relaxed">
              Curated tutorials, architecture deep-dives, and tech insights delivered directly to your inbox. No spam.
            </p>

            {subscribed ? (
              <div className="mt-6 flex items-center gap-2 p-3.5 bg-white/15 backdrop-blur-md rounded-xl text-sm font-semibold max-w-md">
                <CheckCircle className="w-5 h-5 text-emerald-300 shrink-0" />
                <span>You're on the list! Check your inbox soon.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="mt-6 flex flex-col sm:flex-row gap-3 max-w-md">
                <div className="relative flex-1">
                  <Mail className="w-5 h-5 text-brand-200 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder="Enter your work email..."
                    className="w-full pl-11 pr-4 py-3 rounded-xl bg-white/15 border border-white/25 placeholder:text-brand-200 text-white text-sm focus:outline-none focus:ring-2 focus:ring-white/50 backdrop-blur-sm"
                  />
                </div>
                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl bg-white text-brand-700 font-bold text-sm hover:bg-brand-50 transition-all shadow-md flex items-center justify-center gap-2 shrink-0 active:scale-95"
                >
                  <span>Subscribe</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 lg:gap-12">
          {/* Column 1: Brand */}
          <div className="space-y-4 md:col-span-1">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white shadow-md shadow-brand-500/20">
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M4 19.5V6.5C4 5.39543 4.89543 4.5 6 4.5H18C19.1046 4.5 20 5.39543 20 6.5V19.5"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M8 9H16"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M8 13H13"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                  <circle cx="16.5" cy="13.5" r="1.5" fill="currentColor" />
                </svg>
              </div>
              <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                Meta<span className="text-brand-600 dark:text-brand-400">Blog</span>
              </span>
            </Link>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              Open-source engineering blog dedicated to modern web frameworks, AI applications, architecture design, and developer tutorials.
            </p>
            {/* Social Links */}
            <div className="flex items-center gap-3 pt-2 text-slate-400">
              <a
                href="https://github.com/unenbat623/teamBlog"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800/80 hover:text-brand-600 dark:hover:text-brand-400 hover:scale-105 transition"
                title="GitHub repository"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://twitter.com/Unenbat050604"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800/80 hover:text-brand-600 dark:hover:text-brand-400 hover:scale-105 transition"
                title="Twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/zele-m-7a4b7823b/"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800/80 hover:text-brand-600 dark:hover:text-brand-400 hover:scale-105 transition"
                title="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://www.instagram.com/unenbat_623/"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800/80 hover:text-brand-600 dark:hover:text-brand-400 hover:scale-105 transition"
                title="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/" className="text-slate-600 dark:text-slate-400 hover:text-brand-600 dark:hover:text-brand-400 transition">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-slate-600 dark:text-slate-400 hover:text-brand-600 dark:hover:text-brand-400 transition">
                  All Articles
                </Link>
              </li>
              <li>
                <Link href="/bookmarks" className="text-slate-600 dark:text-slate-400 hover:text-brand-600 dark:hover:text-brand-400 transition">
                  Reading List
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-slate-600 dark:text-slate-400 hover:text-brand-600 dark:hover:text-brand-400 transition">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Tech Topics */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-4">
              Tech Topics
            </h3>
            <ul className="space-y-2.5 text-sm">
              {["react", "nextjs", "javascript", "python", "ai", "webdev"].map((tag) => (
                <li key={tag}>
                  <Link
                    href={`/blog?tag=${tag}`}
                    className="text-slate-600 dark:text-slate-400 hover:text-brand-600 dark:hover:text-brand-400 capitalize transition"
                  >
                    #{tag}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-4">
              Connect
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Have technical questions, article suggestions, or want to contribute?
            </p>
            <div className="text-sm font-medium text-slate-900 dark:text-slate-200">
              <p>Email: contact@teamblog.dev</p>
              <p className="mt-1 text-slate-500 text-xs">Ulaanbaatar, Mongolia</p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-600 dark:text-brand-400 hover:underline pt-2"
            >
              <span>Contact editorial team</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-slate-200/80 dark:border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} MetaBlog. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-slate-700 dark:hover:text-slate-300">Privacy Policy</a>
            <a href="#" className="hover:text-slate-700 dark:hover:text-slate-300">Terms of Service</a>
            <a href="#" className="hover:text-slate-700 dark:hover:text-slate-300">Source Code</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
