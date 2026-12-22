import React, { useState } from 'react'
import { TimelyProvider, openPopupWidget, Product } from 'react-timely'

// Plays a Ditto app's part against the website running locally on port 7000.
// Point it elsewhere with REACT_APP_BOOKING_URL.
const BOOKING_PAGE =
  process.env.REACT_APP_BOOKING_URL ||
  'http://localhost:7000/tools/book-a-call/?origin_cta=dwa-help'

// Loads, but never says ready, so the 10-second fallback shows.
const NEVER_READY = 'https://example.com/'

const POLICY_PAGE = '/health/status/8f14e45f-ceea-467a-9575-a3e1d5b2a9c1'

const buttonStyle: React.CSSProperties = {
  padding: '10px 16px',
  fontSize: 16,
  borderRadius: 8,
  border: '1px solid #1765c1',
  background: '#fff',
  color: '#1765c1',
  cursor: 'pointer'
}

const App = () => {
  const [closes, setCloses] = useState(0)
  const [path, setPath] = useState(window.location.pathname)

  const book = (product?: Product, url = BOOKING_PAGE) =>
    openPopupWidget({
      url,
      product,
      onClose: () => setCloses((count) => count + 1)
    })

  const goTo = (next: string) => {
    window.history.pushState(null, '', next)
    setPath(next)
  }

  return (
    <TimelyProvider>
      <main style={{ maxWidth: 720, margin: '0 auto', padding: 24 }}>
        <h1>Stand-in for a Ditto app</h1>
        <p>
          Booking page: <code>{BOOKING_PAGE}</code>
          <br />
          This page: <code>{path}</code> (sent as <code>embed_path</code>, with
          IDs removed)
          <br />
          Windows closed: <strong>{closes}</strong>
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
          <button type='button' style={buttonStyle} onClick={() => book()}>
            Pick a suitable time
          </button>
          <button
            type='button'
            style={buttonStyle}
            onClick={() => book('Health')}
          >
            Health
          </button>
          <button
            type='button'
            style={buttonStyle}
            onClick={() => book('Term')}
          >
            Term
          </button>
          <button
            type='button'
            style={buttonStyle}
            onClick={() => book(undefined, NEVER_READY)}
          >
            A page that never says ready
          </button>
          <button
            type='button'
            style={buttonStyle}
            onClick={() => goTo(path === '/' ? POLICY_PAGE : '/')}
          >
            {path === '/' ? 'Go to a policy page' : 'Back to /'}
          </button>
        </div>

        {/* Tall enough to check the page behind the window doesn't scroll. */}
        {Array.from({ length: 40 }, (_, i) => (
          <p key={i} style={{ color: '#888' }}>
            Page content {i + 1}
          </p>
        ))}
      </main>
    </TimelyProvider>
  )
}

export default App
