'use client';

import { Config } from '../lib/validator';
import { FormRenderer } from './FormRenderer';
import { TableRenderer } from './TableRenderer';
import { DashboardRenderer } from './DashboardRenderer';
import { ErrorCard } from './ErrorCard';

export function DynamicRenderer({ config }: { config: Config }) {
  if (config.component === 'form') {
    return <FormRenderer config={config} />;
  }

  if (config.component === 'table') {
    return <TableRenderer config={config} />;
  }

  if (config.component === 'dashboard') {
    return <DashboardRenderer config={config} />;
  }

  return <ErrorCard title="Unsupported Component" description={`The component '${(config as any).component}' is not registered.`} />;
}
