import { IS_GITHUB_PAGES } from '@/utils/site'

/**
 * Next.js `output: 'export'` fails when a dynamic route's
 * `generateStaticParams()` returns an empty array. In static export mode,
 * emit a single sentinel param so the route can build; the page renders
 * `notFound()` for it. Other targets keep the empty list.
 */
export function withExportFallback<T>(params: T[], fallback: T): T[] {
  if (params.length > 0 || !IS_GITHUB_PAGES) return params
  return [fallback]
}
