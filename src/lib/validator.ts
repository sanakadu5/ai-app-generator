'use client';

import { z } from 'zod';

const fieldSchema = z.object({
  type: z.enum(['text', 'email', 'password', 'number', 'select', 'checkbox']),
  label: z.string().min(1),
  name: z.string().min(1),
  placeholder: z.string().optional(),
  options: z.array(z.string()).optional(),
});

const formSchema = z.object({
  component: z.literal('form'),
  title: z.string().min(1),
  subtitle: z.string().optional(),
  fields: z.array(fieldSchema).min(1),
});

const tableSchema = z.object({
  component: z.literal('table'),
  title: z.string().min(1),
  columns: z.array(z.string()).min(1),
  rows: z.array(z.array(z.string())).optional(),
});

const cardSchema = z.object({
  label: z.string().min(1),
  value: z.string().min(1),
  icon: z.enum(['users', 'dollar', 'package', 'bar']).optional(),
  trend: z.string().optional(),
});

const dashboardSchema = z.object({
  component: z.literal('dashboard'),
  title: z.string().min(1),
  cards: z.array(cardSchema).min(1),
  stats: z.array(
    z.object({
      title: z.string().min(1),
      value: z.string().min(1),
    })
  ).optional(),
  status: z.string().optional(),
});

const configSchema = z.discriminatedUnion('component', [formSchema, tableSchema, dashboardSchema]);

export type Config = z.infer<typeof configSchema>;

export function validateJsonConfig(configJson: string) {
  if (!configJson.trim()) {
    return {
      valid: false,
      parseError: false,
      message: 'Configuration cannot be empty.',
      data: null as Config | null,
    };
  }

  try {
    const json = JSON.parse(configJson);
    const validated = configSchema.safeParse(json);
    if (!validated.success) {
      const message = validated.error.issues
        .map((issue) => {
          const path = issue.path.length ? issue.path.join('.') : 'root';
          return `${path}: ${issue.message}`;
        })
        .join('\n');
      return {
        valid: false,
        parseError: false,
        message: message || 'Invalid configuration schema.',
        data: null as Config | null,
      };
    }

    return {
      valid: true,
      parseError: false,
      message: 'Configuration is valid.',
      data: validated.data,
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unable to parse JSON.';
    return {
      valid: false,
      parseError: true,
      message,
      data: null as Config | null,
    };
  }
}
