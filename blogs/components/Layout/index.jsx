import React, { useState, useEffect } from "react";
import Head from "next/head";
import Navbar from "../Navbar";
import Footer from "../Footer";
import { ThemeProvider } from "./ThemeContext";
import { ArrowUp } from "lucide-react";

const LayoutContent = ({ children, title, description }) => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const pageTitle = title ? `${title} | MetaBlog` : "MetaBlog - Next Generation Tech & Lifestyle Blog";
  const pageDescription = description || "Discover high quality articles on React, Next.js, AI, Python, Web Development and modern software engineering.";

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-200">
      <Head>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
        {/* OpenGraph */}
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:type" content="website" />
      </Head>

      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
        {children}
      </main>

      <Footer />

      {/* Floating Scroll to Top button */}
      {showScrollTop && (
        <button
          type="button"
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-40 p-3 rounded-full bg-brand-600 text-white shadow-lg shadow-brand-500/30 hover:bg-brand-500 hover:scale-110 active:scale-95 transition-all duration-200"
          aria-label="Scroll to top"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
    </div>
  );
};

export default function Layout({ children, title, description }) {
  return (
    <ThemeProvider>
      <LayoutContent title={title} description={description}>
        {children}
      </LayoutContent>
    </ThemeProvider>
  );
}
