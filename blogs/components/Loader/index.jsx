import React from "react";

export function SkeletonCard() {
  return (
    <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden shadow-xs animate-pulse">
      <div className="h-52 bg-slate-200 dark:bg-slate-800 w-full" />
      <div className="p-5 space-y-4">
        <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-1/3" />
        <div className="space-y-2">
          <div className="h-5 bg-slate-200 dark:bg-slate-800 rounded w-full" />
          <div className="h-5 bg-slate-200 dark:bg-slate-800 rounded w-3/4" />
        </div>
        <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded w-5/6" />
        <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-slate-200 dark:bg-slate-800" />
            <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded w-20" />
          </div>
          <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded w-12" />
        </div>
      </div>
    </div>
  );
}

export function SkeletonGrid({ count = 6 }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}

export default function Loader() {
  return (
    <div className="w-full py-12">
      <SkeletonGrid count={6} />
    </div>
  );
}
