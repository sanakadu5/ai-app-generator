'use client';

export function SkeletonCard() {
  return (
    <div className="space-y-4 animate-pulse">
      <div className="h-5 w-3/5 rounded-full bg-slate-300 dark:bg-slate-700" />
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="h-44 rounded-[1.5rem] bg-slate-200 dark:bg-slate-800" />
        <div className="h-44 rounded-[1.5rem] bg-slate-200 dark:bg-slate-800" />
      </div>
      <div className="h-6 rounded-full bg-slate-300 dark:bg-slate-700" />
      <div className="h-32 rounded-[1.5rem] bg-slate-200 dark:bg-slate-800" />
    </div>
  );
}
