<div align="center">
  <img src="blogs/public/metablog.png" alt="MetaBlog Logo" width="96" height="96" style="border-radius: 20px; margin-bottom: 16px;" />
  
  # 🚀 MetaBlog — Next-Generation Tech & Lifestyle Platform
  
  <p align="center">
    <strong>A high-performance, modern, and beautifully designed developer blog powered by Next.js, Tailwind CSS, and dev.to API.</strong>
  </p>

  <p align="center">
    <a href="https://team-blog-ten.vercel.app" target="_blank">
      <img src="https://img.shields.io/badge/Live%20Demo-team--blog--ten.vercel.app-6366f1?style=for-the-badge&logo=vercel" alt="Live Demo" />
    </a>
  </p>

  <p align="center">
    <img src="https://img.shields.io/badge/Next.js-14.2-black?style=flat-square&logo=next.js" alt="Next.js" />
    <img src="https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react" alt="React" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=flat-square&logo=tailwind-css" alt="Tailwind CSS" />
    <img src="https://img.shields.io/badge/ISR_Caching-Enabled-success?style=flat-square" alt="ISR Caching" />
    <img src="https://img.shields.io/badge/License-MIT-blue?style=flat-square" alt="License" />
  </p>
</div>

---

## 📖 About MetaBlog

**MetaBlog** (`teamBlog`) is an open-source, next-generation blog and content discovery platform designed for software engineers, developers, and tech enthusiasts. 

Built with **Next.js**, **Tailwind CSS**, and integrating real-time content from the global **dev.to** developer ecosystem, MetaBlog delivers a blazing-fast, distraction-free reading experience with ultra-modern UI/UX paradigms, dark/light theme persistence, client-side bookmarks, and keyboard-driven search navigation.

### 🎯 Key Goals
- **Blazing Fast Performance**: Powered by Incremental Static Regeneration (ISR) and static page generation for sub-second page loads and optimal SEO.
- **Top-Tier Reading Experience**: Features an on-scroll reading progress bar, estimated reading time, author badges, syntax-highlighted code blocks, and social sharing.
- **Intuitive Content Discovery**: Filter seamlessly by popular tech tags (React, Next.js, AI/ML, Python, TypeScript, WebDev) or search with live instant results.
- **Offline Reading List**: Save articles locally to your personal bookmark collection without needing mandatory registration.

---

## ✨ Core Features & Highlights

| Feature | Description |
| :--- | :--- |
| 🌓 **Dark & Light Mode** | Smooth theme engine with persistence in `localStorage` and system preference detection. |
| ⚡️ **Live Search Modal** | Keyboard-accessible search (`⌘K` / `Ctrl+K`) with instant query debounce and topic shortcuts. |
| 🌟 **Hero Spotlight Showcase** | Dynamic hero section highlighting the top trending story with category badges and author details. |
| 🏷️ **Topic & Category Tabs** | Quick-filter tabs for React, Next.js, Python, JavaScript, AI, DevOps, CSS, and Career advice. |
| 🔖 **Personal Bookmarks** | Dedicated `/bookmarks` reading list to save, search, and manage articles stored in browser storage. |
| 📖 **Article Reader Mode** | Live on-scroll reading progress indicator, clean typography with `@tailwindcss/typography`, and reaction counters. |
| 📤 **Social Sharing** | One-click share actions for Twitter/X, LinkedIn, Facebook, and link copy with toast notification. |
| 💬 **Interactive Contact & FAQ** | Modern contact form with real-time feedback, headquarters information, and FAQ accordion. |
| 🚀 **Vercel Monorepo Ready** | Configured with root & subfolder build delegation scripts for seamless Vercel continuous deployment. |

---

## 🏗️ Architecture & Project Structure

```text
teamBlog/
├── package.json              # Root workspace delegation scripts
├── .gitignore                # Root gitignore rules
├── blogs/                    # Main Next.js Application
│   ├── components/           # Reusable UI components
│   │   ├── Card/             # Interactive Article Card with bookmark toggle
│   │   ├── Card_4/           # Hero Spotlight Showcase banner
│   │   ├── CategoryTabs/     # Topic filter pills
│   │   ├── ContactSection/   # Contact info cards & interactive form
│   │   ├── Footer/           # Rich footer with newsletter & sitemap
│   │   ├── Layout/           # Global layout, SEO Head & ThemeContext
│   │   ├── Loader/           # Animated Skeleton grid & spinners
│   │   ├── Navbar/           # Glassmorphism navbar with theme & search buttons
│   │   └── SearchModal/      # Live search modal with keyboard shortcuts
│   ├── pages/                # Next.js Pages & API Routes
│   │   ├── _app.js           # App wrapper with Layout & global styles
│   │   ├── _document.js      # HTML Document with font preloading
│   │   ├── 404.jsx           # Custom interactive 404 error page
│   │   ├── blog.jsx          # All Blogs directory (filters, search, sorting)
│   │   ├── bookmarks.jsx     # Saved articles & reading list manager
│   │   ├── contact.jsx       # Contact page with FAQ accordion
│   │   ├── index.js          # Homepage (Hero showcase, trending grid, ISR)
│   │   └── blog/[id].jsx     # Article reading page (progress bar, social share)
│   ├── styles/
│   │   └── globals.css       # Tailwind CSS, custom scrollbars, typography
│   ├── utils/
│   │   ├── api.js            # dev.to API client, date formatting, BookmarksManager
│   │   └── function.js       # Backward-compatible helper exports
│   ├── public/               # Static assets & brand logos
│   ├── next.config.js        # Next.js config with remote image patterns
│   └── tailwind.config.js    # Tailwind configuration with typography plugin
```

---

## 🛠️ Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (React 18 / Pages & ISR Architecture)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) + [@tailwindcss/typography](https://github.com/tailwindlabs/tailwindcss-typography)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Data Source**: [dev.to Community API](https://developers.forem.com/api)
- **State & Theme**: React Context + LocalStorage API
- **Deployment**: [Vercel](https://vercel.com)

---

## 🚀 Getting Started

### Prerequisites
Make sure you have Node.js 18+ installed on your machine:
```bash
node -v # >= 18.0.0
npm -v  # >= 9.0.0
```

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/unenbat623/teamBlog.git
   cd teamBlog
   ```

2. **Install dependencies:**
   ```bash
   cd blogs
   npm install
   ```

3. **Start the local development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser to view the blog.

4. **Build for production:**
   ```bash
   npm run build
   npm run start
   ```

---

## 🌐 Deployment on Vercel

MetaBlog is optimized out-of-the-box for [Vercel](https://vercel.com):

1. Import the repository into your Vercel dashboard.
2. If your **Root Directory** in Vercel is set to `./` or `blogs`, the build command `npm run build` will execute smoothly.
3. Your production blog is automatically built and deployed on every push to `main`!

Live production deployment: [https://team-blog-ten.vercel.app](https://team-blog-ten.vercel.app)

---

## 👨‍💻 Author & Maintainer

- **GitHub**: [@unenbat623](https://github.com/unenbat623)
- **Twitter**: [@Unenbat050604](https://twitter.com/Unenbat050604)
- **LinkedIn**: [Unenbat (Zele)](https://www.linkedin.com/in/zele-m-7a4b7823b/)
- **Instagram**: [@unenbat_623](https://www.instagram.com/unenbat_623/)

---

## 📄 License

This project is licensed under the **MIT License**. Feel free to use, modify, and distribute it for personal and commercial projects.
