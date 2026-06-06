'use client';

import { motion } from 'framer-motion';
import type { Config } from '../lib/validator';
import { iconMap } from '../lib/iconMap';

interface DashboardRendererProps {
  config: Extract<Config, { component: 'dashboard' }>;
}

const cardVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0 },
};

export function DashboardRenderer({ config }: DashboardRendererProps) {
  return (
    <div className="space-y-6">
      <div className="rounded-[1.75rem] bg-white p-6 shadow-sm dark:bg-slate-950/80">
        <div className="flex flex-col gap-2">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-indigo-600">{config.title}</p>
          <h3 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">{config.title}</h3>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {config.cards.map((card, index) => {
            const Icon = iconMap[card.icon || 'users'] ?? iconMap.users;
            return (
              <motion.div
                key={`${card.label}-${index}`}
                className="rounded-[1.75rem] border border-slate-200 bg-slate-50 p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_30px_rgba(99,102,241,0.15)] dark:border-slate-800 dark:bg-slate-900"
                initial="hidden"
                animate="visible"
                variants={cardVariants}
                transition={{ duration: 0.35, delay: index * 0.05 }}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="rounded-2xl bg-indigo-600/10 p-3 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-200">
                    <Icon size={20} />
                  </div>
                  {card.trend ? <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300">{card.trend}</span> : null}
                </div>
                <p className="mt-5 text-sm text-slate-500 dark:text-slate-400">{card.label}</p>
                <p className="mt-2 text-3xl font-semibold text-slate-900 dark:text-slate-100">{card.value}</p>
              </motion.div>
            );
          })}
        </div>
      </div>

      <div className="grid gap-4 rounded-[1.75rem] bg-slate-50 p-6 shadow-sm dark:bg-slate-900/80">
        <div className="divide-y divide-slate-200/70 dark:divide-slate-800/70">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">Dashboard summary</p>
              <p className="text-sm text-slate-500 dark:text-slate-400">Everything is configured directly from JSON.</p>
            </div>
            {config.status ? (
              <span className="inline-flex rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-slate-600 dark:bg-slate-800 dark:text-slate-300">{config.status}</span>
            ) : null}
          </div>
          <div className="grid gap-4 pt-4 sm:grid-cols-2">
            {config.stats?.map((stat) => (
              <div key={stat.title} className="rounded-3xl bg-white p-4 dark:bg-slate-950/80">
                <p className="text-sm text-slate-500 dark:text-slate-400">{stat.title}</p>
                <p className="mt-2 text-2xl font-semibold text-slate-900 dark:text-slate-100">{stat.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
