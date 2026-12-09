// vercel.ts - Vercel project configuration
import { routes, type VercelConfig } from '@vercel/config/v1';

export const config: VercelConfig = {
  buildCommand: 'npm run build',
  framework: 'nextjs',
  devCommand: 'npm run dev',
  installCommand: 'npm install',
  regions: ['iad1'],
  functions: {
    'app/api/**/*.ts': {
      maxDuration: 30,
    },
  },
  headers: [
    routes.cacheControl('/icons/(.*)', { public: true, maxAge: '1 year', immutable: true }),
    routes.cacheControl('/manifest.json', { public: true, maxAge: '1 day' }),
    routes.cacheControl('/sw.js', { public: true, maxAge: '0s', mustRevalidate: true }),
  ],
  rewrites: [
    // PWA support - ensure service worker works
    routes.rewrite('/sw.js', '/sw.js'),
  ],
  crons: [],
};