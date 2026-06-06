'use client';

import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Moon, Sun, FileText, Eye, AlertTriangle } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { sampleTemplates } from '../lib/templates';
import { validateJsonConfig } from '../lib/validator';
import { DynamicRenderer } from '../components/DynamicRenderer';
import { ErrorCard } from '../components/ErrorCard';
import { SkeletonCard } from '../components/SkeletonCard';

const statusStyles = {
  valid: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300',
  invalid: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-200',
};

export default function HomePage() {
  const { configJson, setConfigJson } = useAppStore();
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [previewMode, setPreviewMode] = useState('Live');
  const [isLoading, setIsLoading] = useState(true);

  const parsedResult = useMemo(() => validateJsonConfig(configJson), [configJson]);

  useEffect(() => {
    setTimeout(() => setIsLoading(false), 600);
  }, []);

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  const activeStatus = parsedResult.valid ? 'valid' : 'invalid';
  const previewKey = parsedResult.valid && parsedResult.data ? `${parsedResult.data.component}-${parsedResult.data.title}` : 'invalid-preview';

  return (
    <main className="min-h-screen px-4 py-6 lg:px-10">
      <div className="mx-auto max-w-7xl space-y-6">
        <header className="rounded-[2rem] border border-slate-200/80 bg-white/70 p-6 shadow-soft backdrop-blur-xl dark:border-slate-700/70 dark:bg-slate-950/80">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-indigo-600">AI App Generator</p>
              <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 dark:text-slate-50">Build UI from JSON configuration</h1>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-300">
                Edit JSON on the left and see the preview update instantly. Invalid JSON and unsupported components fail gracefully.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button type="button" className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800">
                <Eye size={16} /> {previewMode} Mode
              </button>
              <button type="button" className="inline-flex items-center gap-2 rounded-full bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-lg shadow-indigo-500/10 transition hover:bg-indigo-700">
                <FileText size={16} /> Export JSON
              </button>
              <button type="button" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')} className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800">
                {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
                {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
              </button>
            </div>
          </div>
        </header>

        <section className="grid gap-6 lg:grid-cols-2">
          <div className="space-y-4 rounded-[2rem] border border-slate-200/80 bg-white/80 p-5 shadow-soft backdrop-blur-xl dark:border-slate-700/70 dark:bg-slate-950/80">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">JSON Configuration</h2>
                <p className="text-sm text-slate-500 dark:text-slate-400">Use the editor to describe your UI component, fields, and layout.</p>
              </div>
              <button type="button" onClick={() => setConfigJson(sampleTemplates.registration)} className="rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700">
                Load Template
              </button>
            </div>
            <div className="space-y-3">
              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-900">
                <textarea
                  value={configJson}
                  onChange={(e) => setConfigJson(e.target.value)}
                  placeholder="Type JSON here..."
                  className="min-h-[360px] w-full resize-none rounded-3xl border-none bg-transparent p-4 text-sm text-slate-900 outline-none ring-0 focus:ring-0 dark:text-slate-100"
                  spellCheck="false"
                />
              </div>
              {!parsedResult.valid ? (
                <div className="rounded-3xl border border-amber-300/70 bg-amber-50 px-4 py-3 text-sm text-amber-800 dark:border-amber-500/20 dark:bg-amber-950/40 dark:text-amber-200">
                  <div className="flex items-center gap-2 text-sm font-semibold">
                    <AlertTriangle size={16} /> JSON issues detected
                  </div>
                  <p className="mt-2 whitespace-pre-line text-sm leading-6">{parsedResult.message}</p>
                </div>
              ) : null}
              <div className="grid gap-3 sm:grid-cols-3">
                <button type="button" onClick={() => setConfigJson(sampleTemplates.registration)} className="rounded-2xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">
                  Registration Form
                </button>
                <button type="button" onClick={() => setConfigJson(sampleTemplates.employeeTable)} className="rounded-2xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700">
                  Employee Table
                </button>
                <button type="button" onClick={() => setConfigJson(sampleTemplates.salesDashboard)} className="rounded-2xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700">
                  Sales Dashboard
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-4 rounded-[2rem] border border-slate-200/80 bg-white/80 p-5 shadow-soft backdrop-blur-xl dark:border-slate-700/70 dark:bg-slate-950/80">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Live Preview</h2>
                <p className="text-sm text-slate-500 dark:text-slate-400">Rendered view updates immediately as JSON changes.</p>
              </div>
              <span className={`inline-flex items-center rounded-full px-3 py-1 text-sm font-medium ${statusStyles[activeStatus]}`}>
                {parsedResult.valid ? 'Valid JSON' : 'Invalid JSON'}
              </span>
            </div>

            <div className="rounded-[2rem] border border-slate-200/80 bg-slate-50 p-6 shadow-sm dark:border-slate-700/70 dark:bg-slate-900">
              <AnimatePresence mode="wait">
                <motion.div
                  key={previewKey}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -18 }}
                  transition={{ duration: 0.3 }}
                >
                  {isLoading ? (
                    <SkeletonCard />
                  ) : parsedResult.valid && parsedResult.data ? (
                    <DynamicRenderer config={parsedResult.data} />
                  ) : parsedResult.parseError ? (
                    <ErrorCard title="Invalid JSON" description={parsedResult.message} />
                  ) : (
                    <ErrorCard title="Configuration issue" description={parsedResult.message} />
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
