const APP_BASE =
  typeof window !== 'undefined' && import.meta.env.PROD
    ? new URL('../', import.meta.url).pathname
    : '/';

export function assetUrl(path: string): string {
  const clean = path.replace(/^\/+/, '');
  return `${APP_BASE}${clean}`;
}
