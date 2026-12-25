// utils/api.js - Centralized API and utility functions for teamBlog

const API_BASE = "https://dev.to/api";

// dev.to rejects requests without a User-Agent, and Workers do not send one.
const SERVER_FETCH_OPTIONS =
  typeof window === "undefined" ? { headers: { "User-Agent": "teamBlog" } } : undefined;

export const POPULAR_TAGS = [
  { label: "All Topics", value: "" },
  { label: "React", value: "react" },
  { label: "Next.js", value: "nextjs" },
  { label: "JavaScript", value: "javascript" },
  { label: "TypeScript", value: "typescript" },
  { label: "Web Development", value: "webdev" },
  { label: "Python", value: "python" },
  { label: "AI & ML", value: "ai" },
  { label: "CSS / Design", value: "css" },
  { label: "Career & Tech", value: "career" },
];

/**
 * Safely normalize tag list to always be an array of strings
 */
export function normalizeTags(article) {
  if (!article) return [];
  if (Array.isArray(article.tag_list)) return article.tag_list;
  if (Array.isArray(article.tags)) return article.tags;
  if (typeof article.tag_list === "string") {
    return article.tag_list.split(",").map((s) => s.trim()).filter(Boolean);
  }
  if (typeof article.tags === "string") {
    return article.tags.split(",").map((s) => s.trim()).filter(Boolean);
  }
  return [];
}

/**
 * Clean and format article object
 */
export function sanitizeArticle(article) {
  if (!article) return null;
  return {
    ...article,
    tag_list: normalizeTags(article),
  };
}

/**
 * Fetch articles with flexible filters
 */
export async function fetchArticles({
  page = 1,
  per_page = 9,
  tag = "",
  state = "rising",
} = {}) {
  try {
    const params = new URLSearchParams({
      page: String(page),
      per_page: String(per_page),
    });

    if (tag) {
      params.append("tag", tag);
    } else if (state) {
      params.append("state", state);
    }

    const res = await fetch(`${API_BASE}/articles?${params.toString()}`, SERVER_FETCH_OPTIONS);
    if (!res.ok) {
      throw new Error(`Failed to fetch articles: ${res.statusText}`);
    }
    const data = await res.json();
    if (!Array.isArray(data)) return [];
    return data.map(sanitizeArticle);
  } catch (error) {
    console.error("fetchArticles error:", error);
    return [];
  }
}

/**
 * Fetch a single article by ID
 */
export async function fetchArticleById(id) {
  try {
    const res = await fetch(`${API_BASE}/articles/${id}`, SERVER_FETCH_OPTIONS);
    if (!res.ok) {
      throw new Error(`Article not found: ${res.status}`);
    }
    const data = await res.json();
    return sanitizeArticle(data);
  } catch (error) {
    console.error("fetchArticleById error:", error);
    return null;
  }
}

/**
 * Format ISO date string into readable format
 */
export function formatDate(dateString) {
  if (!dateString) return "Recently";
  try {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return "Recently";
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      timeZone: "UTC", // same text on the server and in every browser
    });
  } catch {
    return "Recently";
  }
}

/**
 * Approximate reading time in minutes
 */
export function calculateReadingTime(textOrHtml) {
  if (!textOrHtml) return 3;
  const clean = textOrHtml.replace(/<[^>]*>?/gm, "");
  const words = clean.trim().split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 200));
}

/**
 * LocalStorage bookmarks manager
 */
export const BookmarksManager = {
  KEY: "teamblog_bookmarks_v1",

  getAll() {
    if (typeof window === "undefined") return [];
    try {
      const saved = localStorage.getItem(this.KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  },

  isBookmarked(id) {
    if (typeof window === "undefined" || !id) return false;
    const list = this.getAll();
    return list.some((item) => String(item.id) === String(id));
  },

  toggle(article) {
    if (typeof window === "undefined" || !article?.id) return false;
    try {
      const list = this.getAll();
      const exists = list.some((item) => String(item.id) === String(article.id));
      let updated;
      if (exists) {
        updated = list.filter((item) => String(item.id) !== String(article.id));
      } else {
        const itemToSave = {
          id: article.id,
          title: article.title,
          description: article.description,
          cover_image: article.cover_image || article.social_image,
          readable_publish_date: article.readable_publish_date,
          published_at: article.published_at || article.created_at,
          reading_time_minutes: article.reading_time_minutes || 3,
          positive_reactions_count: article.positive_reactions_count || 0,
          tag_list: normalizeTags(article),
          user: {
            name: article.user?.name || "Author",
            profile_image: article.user?.profile_image,
          },
        };
        updated = [itemToSave, ...list];
      }
      localStorage.setItem(this.KEY, JSON.stringify(updated));
      window.dispatchEvent(new Event("bookmarks_updated"));
      return !exists;
    } catch {
      return false;
    }
  },
};
