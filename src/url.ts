import type { TimelyWidgetProps } from './types'

export const ID_PLACEHOLDER = ':id'

// The booking page cuts embed_path here too.
const MAX_PATH_LENGTH = 300
const PRODUCTS: readonly string[] = ['Health', 'Term']

// App addresses carry record IDs, e.g. /health/status/:policyId, and embed_path ends up in
// the booking's record and in analytics. A segment with a digit or of 20+ characters is treated as
// an ID: that also drops the odd slug with a digit in it, which is the cheaper mistake.
const isIdLike = (segment: string) => /\d/.test(segment) || segment.length >= 20

/** The path, without its query or hash, with every ID-like segment replaced by `:id`. */
export const scrubPath = (path: string): string => {
  const pathname = path.split(/[?#]/)[0]
  if (!pathname.startsWith('/')) return '/'
  return pathname
    .split('/')
    .map((segment) => (segment && isIdLike(segment) ? ID_PLACEHOLDER : segment))
    .join('/')
    .slice(0, MAX_PATH_LENGTH)
}

type PageLocation = Pick<Location, 'host' | 'pathname' | 'href'>

/** The booking page's address, with the app's page, product and any `utm` values added. */
export const buildBookingUrl = (
  options: TimelyWidgetProps,
  page: PageLocation
): URL => {
  const target = new URL(options.url, page.href)
  const params = target.searchParams

  Object.entries(options.utm ?? {}).forEach(([key, value]) => {
    if (typeof value === 'string' && value) params.set(key, value)
  })

  const embed = options.embed ?? {}
  // host, not hostname: the booking page needs the port to recognise localhost:3002.
  params.set('embed_domain', embed.embed_domain ?? page.host)
  params.set('embed_path', scrubPath(embed.embed_path ?? page.pathname))
  params.set('embed_type', embed.embed_type ?? 'popup')

  const product = options.product ?? options.prefill?.product
  if (product && PRODUCTS.includes(product)) params.set('product', product)

  return target
}
