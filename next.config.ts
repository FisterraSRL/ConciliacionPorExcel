import type { NextConfig } from 'next';

const instanceNames = new Map([
  ['conciliacion-por-excel-andreani', 'Andreani'],
  ['conciliacion-por-excel-produccion', 'Producción'],
  ['conciliacion-por-excel', 'Desarrollo'],
]);

const project = process.env.VERCEL_PROJECT_NAME
  ?? process.env.VERCEL_PROJECT_PRODUCTION_URL?.replace(/\.vercel\.app$/, '');
const instance = process.env.NEXT_PUBLIC_INSTANCE_NAME?.trim()
  || (project ? instanceNames.get(project) : 'Desarrollo local')
  || 'Sin identificar';

const nextConfig: NextConfig = {
  env: {
    NEXT_PUBLIC_INSTANCE_NAME: process.env.VERCEL_ENV === 'preview'
      ? `${instance} · Vista previa`
      : instance,
  },
};

export default nextConfig;
