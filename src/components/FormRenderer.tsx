'use client';

import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import type { Config } from '../lib/validator';

interface FormRendererProps {
  config: Extract<Config, { component: 'form' }>;
}

export function FormRenderer({ config }: FormRendererProps) {
  const [submittedData, setSubmittedData] = useState<Record<string, any> | null>(null);
  const { register, handleSubmit, watch } = useForm<Record<string, any>>({
    defaultValues: useMemo(() => {
      const defaults: Record<string, any> = {};
      config.fields.forEach((field) => {
        defaults[field.name] = field.type === 'checkbox' ? false : '';
      });
      return defaults;
    }, [config.fields]),
  });

  const onSubmit = (data: Record<string, any>) => {
    setSubmittedData(data);
  };

  const watchedAll = watch();

  return (
    <div className="space-y-6">
      <div className="rounded-[1.75rem] bg-white p-6 shadow-sm dark:bg-slate-950/80">
        <div className="flex flex-col gap-2">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-indigo-600">{config.title}</p>
          <h3 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">{config.subtitle || 'Build high-converting forms instantly.'}</h3>
          {config.subtitle ? <p className="text-sm text-slate-500 dark:text-slate-400">{config.subtitle}</p> : null}
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
          {config.fields.map((field, index) => {
            const key = `${field.name}-${field.type}`;
            if (field.type === 'checkbox') {
              return (
                <motion.label
                  key={key}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: index * 0.05 }}
                  className="inline-flex w-full cursor-pointer items-center gap-3 rounded-3xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm font-medium text-slate-700 shadow-sm transition hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
                >
                  <input type="checkbox" {...register(field.name)} className="h-5 w-5 rounded-md border-slate-300 text-indigo-600 focus:ring-indigo-500" />
                  <span>{field.label}</span>
                </motion.label>
              );
            }

            return (
              <motion.div
                key={key}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
                className="space-y-2"
              >
                <label htmlFor={field.name} className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                  {field.label}
                </label>
                {field.type === 'select' ? (
                  <select
                    id={field.name}
                    {...register(field.name)}
                    className="w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-indigo-400 dark:focus:ring-indigo-500/20"
                  >
                    {field.options?.map((option) => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                ) : (
                  <input
                    id={field.name}
                    type={field.type}
                    placeholder={field.placeholder}
                    {...register(field.name)}
                    className="w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-indigo-400 dark:focus:ring-indigo-500/20"
                  />
                )}
              </motion.div>
            );
          })}
          <button type="submit" className="inline-flex items-center justify-center rounded-full bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700">
            Submit
          </button>
        </form>
      </div>

      <div className="rounded-[1.75rem] bg-slate-50 p-5 shadow-sm dark:bg-slate-900/80">
        <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">Live form preview</p>
        <pre className="mt-3 overflow-x-auto rounded-3xl bg-slate-950/95 p-4 text-xs text-slate-100 dark:bg-slate-900/90">
          {JSON.stringify({ values: watchedAll, submitted: submittedData }, null, 2)}
        </pre>
      </div>
    </div>
  );
}
