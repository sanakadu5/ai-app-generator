'use client';

import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Search, ChevronLeft, ChevronRight } from 'lucide-react';
import type { Config } from '../lib/validator';

interface TableRendererProps {
  config: Extract<Config, { component: 'table' }>;
}

export function TableRenderer({ config }: TableRendererProps) {
  const [query, setQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 4;

  const rows = config.rows?.length ? config.rows : [];

  const filteredRows = useMemo(() => {
    if (!query.trim()) return rows;
    return rows.filter((row) => row.some((cell) => cell.toLowerCase().includes(query.toLowerCase())));
  }, [query, rows]);

  const totalPages = Math.max(1, Math.ceil(filteredRows.length / pageSize));
  const pageRows = filteredRows.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  return (
    <div className="space-y-6">
      <div className="rounded-[1.75rem] bg-white p-6 shadow-sm dark:bg-slate-950/80">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-indigo-600">{config.title}</p>
            <h3 className="mt-2 text-2xl font-semibold text-slate-900 dark:text-slate-100">Table overview</h3>
          </div>
          <div className="relative max-w-sm">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search rows"
              className="w-full rounded-full border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-indigo-400 dark:focus:ring-indigo-500/20"
            />
          </div>
        </div>

        <div className="mt-6 overflow-x-auto rounded-[1.75rem] border border-slate-200 bg-slate-50 shadow-inner dark:border-slate-800 dark:bg-slate-900">
          <table className="min-w-full border-separate border-spacing-0 text-left text-sm">
            <thead className="bg-slate-100 text-slate-500 dark:bg-slate-950/90 dark:text-slate-400">
              <tr>
                {config.columns.map((title) => (
                  <th key={title} className="px-5 py-4 font-medium">{title}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {pageRows.length ? (
                pageRows.map((row, rowIndex) => (
                  <motion.tr
                    key={`${rowIndex}-${row.join('-')}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25, delay: rowIndex * 0.04 }}
                    className="border-t border-slate-200/80 hover:bg-slate-100 dark:border-slate-800 dark:hover:bg-slate-950/80"
                  >
                    {row.map((cell, colIndex) => (
                      <td key={colIndex} className="px-5 py-4 text-slate-700 dark:text-slate-200">{cell}</td>
                    ))}
                  </motion.tr>
                ))
              ) : (
                <tr>
                  <td colSpan={config.columns.length} className="px-5 py-8 text-center text-sm text-slate-500 dark:text-slate-400">
                    No matching rows found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="flex flex-col gap-4 rounded-[1.75rem] bg-slate-50 p-5 text-sm text-slate-700 shadow-sm dark:bg-slate-900/80 dark:text-slate-200">
        <div className="flex items-center justify-between">
          <p>{filteredRows.length} rows found</p>
          <div className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-2 shadow-sm dark:bg-slate-950">
            <button
              type="button"
              disabled={currentPage === 1}
              title="Previous page"
              aria-label="Previous page"
              onClick={() => setCurrentPage((page) => Math.max(page - 1, 1))}
              className="rounded-full p-2 text-slate-600 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <ChevronLeft size={18} />
            </button>
            <span className="text-sm font-semibold">{currentPage} / {totalPages}</span>
            <button
              type="button"
              disabled={currentPage === totalPages}
              title="Next page"
              aria-label="Next page"
              onClick={() => setCurrentPage((page) => Math.min(page + 1, totalPages))}
              className="rounded-full p-2 text-slate-600 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400">Hover rows for a clean interactive table experience.</p>
      </div>
    </div>
  );
}
