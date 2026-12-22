import { buildBookingUrl, scrubPath } from './url'

const page = {
  host: 'app.joinditto.in',
  pathname: '/health/status/8f14e45f-ceea-467a-9575-a3e1d5b2a9c1',
  href: 'https://app.joinditto.in/health/status/8f14e45f-ceea-467a-9575-a3e1d5b2a9c1?x=1'
}
const BOOKING = 'https://joinditto.in/tools/book-a-call/?origin_cta=dwa-help'

describe('scrubPath', () => {
  it.each([
    [
      '/health/status/8f14e45f-ceea-467a-9575-a3e1d5b2a9c1',
      '/health/status/:id'
    ],
    ['/term/status/123456', '/term/status/:id'],
    ['/health/status/65a1f0c2e4b0a1b2c3d4e5f6', '/health/status/:id'],
    ['/health/next-steps/POL2024ABC', '/health/next-steps/:id'],
    ['/health/next-steps/abcdefghijklmnopqrstuvwxyz', '/health/next-steps/:id'],
    [
      '/term/hdfc/click-protect/987/requirement/12/questionnaire/34',
      '/term/hdfc/click-protect/:id/requirement/:id/questionnaire/:id'
    ],
    [
      '/health/proposal/care/supreme/abc123',
      '/health/proposal/care/supreme/:id'
    ],
    ['/term/fq/', '/term/fq/'],
    ['/', '/'],
    ['/account', '/account']
  ])('%s → %s', (input, expected) => {
    expect(scrubPath(input)).toBe(expected)
  })

  it('drops the query and hash', () => {
    expect(scrubPath('/term/quote?phone=9999999999#step-2')).toBe('/term/quote')
  })

  it('falls back to / for anything that is not a path', () => {
    expect(scrubPath('https://evil.com/x')).toBe('/')
    expect(scrubPath('')).toBe('/')
  })

  it('cuts long paths at 300 characters', () => {
    expect(scrubPath(`/${'abcdefghij/'.repeat(60)}`)).toHaveLength(300)
  })
})

describe('buildBookingUrl', () => {
  it('adds the app page, scrubbed, and keeps the URL’s own params', () => {
    const url = buildBookingUrl({ url: BOOKING }, page)
    expect(url.origin).toBe('https://joinditto.in')
    expect(url.pathname).toBe('/tools/book-a-call/')
    expect(Object.fromEntries(url.searchParams)).toEqual({
      origin_cta: 'dwa-help',
      embed_domain: 'app.joinditto.in',
      embed_path: '/health/status/:id',
      embed_type: 'popup'
    })
  })

  it('keeps the port in embed_domain, which localhost needs', () => {
    const url = buildBookingUrl(
      { url: 'http://localhost:3000/tools/book-a-call/' },
      { host: 'localhost:3002', pathname: '/', href: 'http://localhost:3002/' }
    )
    expect(url.searchParams.get('embed_domain')).toBe('localhost:3002')
  })

  it('scrubs an embed_path the app passes itself', () => {
    const url = buildBookingUrl(
      { url: BOOKING, embed: { embed_path: '/term/status/42' } },
      page
    )
    expect(url.searchParams.get('embed_path')).toBe('/term/status/:id')
  })

  it('encodes every value, so one cannot add params of its own', () => {
    const url = buildBookingUrl(
      {
        url: BOOKING,
        utm: {
          utm_source: 'a&embed_domain=evil.com',
          referral_url: 'https://x.com/?p=1&q=2'
        }
      },
      page
    )
    expect(url.searchParams.getAll('embed_domain')).toEqual([
      'app.joinditto.in'
    ])
    expect(url.searchParams.get('utm_source')).toBe('a&embed_domain=evil.com')
    expect(url.searchParams.get('referral_url')).toBe('https://x.com/?p=1&q=2')
  })

  it('passes Health or Term only', () => {
    const productOf = (options: Parameters<typeof buildBookingUrl>[0]) =>
      buildBookingUrl(options, page).searchParams.get('product')
    expect(productOf({ url: BOOKING, product: 'Term' })).toBe('Term')
    expect(productOf({ url: BOOKING, prefill: { product: 'Health' } })).toBe(
      'Health'
    )
    expect(
      productOf({ url: BOOKING, prefill: { product: 'Motor' } })
    ).toBeNull()
    expect(productOf({ url: BOOKING })).toBeNull()
  })

  it('never sends a name, phone or email', () => {
    const url = buildBookingUrl(
      {
        url: BOOKING,
        prefill: {
          name: 'Asha',
          phone: '9999999999',
          email: 'a@b.in',
          query: 'q'
        }
      },
      page
    )
    const all = url.toString()
    expect(all).not.toMatch(/Asha|9999999999|a%40b\.in|a@b\.in/)
  })
})
