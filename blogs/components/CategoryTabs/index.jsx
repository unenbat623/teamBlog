import React from "react";
import { POPULAR_TAGS } from "@/utils/api";

export default function CategoryTabs({ selectedTag, onSelectTag }) {
  return (
    <div className="w-full overflow-x-auto no-scrollbar py-2">
      <div className="flex items-center gap-2 min-w-max">
        {POPULAR_TAGS.map((tag) => {
          const isActive = selectedTag === tag.value;
          return (
            <button
              key={tag.label}
              type="button"
              onClick={() => onSelectTag(tag.value)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-150 ${
                isActive
                  ? "bg-brand-600 text-white shadow-md shadow-brand-600/20 scale-102"
                  : "bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              {tag.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
