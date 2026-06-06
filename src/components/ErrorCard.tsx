'use client';

import { AlertTriangle } from 'lucide-react';

interface ErrorCardProps {
  title: string;
  description: string;
}

export function ErrorCard({ title, description }: ErrorCardProps) {
  return (
    <div className="rounded-[1.75rem] border border-rose-200/80 bg-rose-50/80 p-6 text-slate-900 shadow-sm dark:border-rose-500/20 dark:bg-rose-950/60 dark:text-rose-100">
      <div className="flex items-center gap-3 text-rose-700 dark:text-rose-200">
        <AlertTriangle size={22} />
        <h3 className="text-lg font-semibold">{title}</h3>
      </div>
      <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{description}</p>
    </div>
  );
}
