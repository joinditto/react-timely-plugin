import React, {
  CSSProperties,
  Fragment,
  useCallback,
  useEffect,
  useRef,
  useState
} from 'react'
import { createPortal } from 'react-dom'

import { ReactComponent as CloseIcon } from './assets/close-icon.svg'
import { ReactComponent as Loader } from './assets/loader.svg'
import type { TimelyWidgetProps } from './types'
import { buildBookingUrl } from './url'

/** How long to wait for the booking page's `ready` before offering to open it in a tab. */
export const READY_TIMEOUT_MS = 10000

const DEFAULT_TITLE = 'Book a call with Ditto'

type Status = 'loading' | 'slow' | 'ready'

interface OpenWidget {
  options: TimelyWidgetProps
  src: string
  origin: string
}

// The mounted TimelyProvider's handlers; null when none is mounted.
let openHandler: ((options: TimelyWidgetProps) => void) | null = null
let closeHandler: (() => void) | null = null

// The booking page draws its own window and backdrop, and lays them out by the iframe's width, so
// the iframe covers the whole viewport and stays see-through.
const rootStyle: CSSProperties = {
  position: 'fixed',
  inset: 0,
  zIndex: 2147483000
}

const iframeStyle: CSSProperties = {
  position: 'absolute',
  inset: 0,
  width: '100%',
  height: '100%',
  border: 0,
  background: 'transparent',
  // A host page in another color scheme would otherwise paint the iframe opaque.
  colorScheme: 'normal'
}

const overlayStyle: CSSProperties = {
  position: 'absolute',
  inset: 0,
  zIndex: 1,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 16,
  backgroundColor: 'rgba(31, 31, 31, 0.4)',
  fontFamily:
    '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif'
}

const closeButtonStyle: CSSProperties = {
  position: 'absolute',
  top: 16,
  right: 16,
  width: 44,
  height: 44,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: 0,
  border: 0,
  borderRadius: '50%',
  background: 'rgba(0, 0, 0, 0.35)',
  cursor: 'pointer'
}

const slowCardStyle: CSSProperties = {
  maxWidth: 320,
  margin: '0 16px',
  padding: '16px 20px',
  borderRadius: 12,
  background: '#fff',
  color: '#1f1f1f',
  fontSize: 15,
  lineHeight: 1.4,
  textAlign: 'center'
}

const linkStyle: CSSProperties = {
  display: 'inline-block',
  marginTop: 8,
  color: '#1765c1',
  fontWeight: 600
}

const TimelyWidget: React.FC = () => {
  const [widget, setWidget] = useState<OpenWidget | null>(null)
  const [status, setStatus] = useState<Status>('loading')
  const iframeRef = useRef<HTMLIFrameElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  // Read synchronously, so a second tap before the next render still finds the window open.
  const widgetRef = useRef<OpenWidget | null>(null)
  const openerRef = useRef<Element | null>(null)

  const close = useCallback(() => {
    const current = widgetRef.current
    if (!current) return
    widgetRef.current = null
    setWidget(null)
    const opener = openerRef.current
    openerRef.current = null
    if (opener instanceof HTMLElement && opener.isConnected) opener.focus()
    current.options.onClose?.()
  }, [])

  const open = useCallback((options: TimelyWidgetProps) => {
    if (widgetRef.current) return
    const url = buildBookingUrl(options, window.location)
    const next = { options, src: url.toString(), origin: url.origin }
    widgetRef.current = next
    openerRef.current = document.activeElement
    setStatus('loading')
    setWidget(next)
  }, [])

  useEffect(() => {
    openHandler = open
    closeHandler = close
    return () => {
      if (openHandler === open) openHandler = null
      if (closeHandler === close) closeHandler = null
    }
  }, [open, close])

  // While open: hold the page still and listen to the booking page.
  useEffect(() => {
    if (!widget) return undefined
    const { body } = document
    const previousOverflow = body.style.overflow
    body.style.overflow = 'hidden'

    const onMessage = (event: MessageEvent) => {
      // Only our own iframe, on the booking page's origin: any other page or frame can post here.
      if (event.source !== iframeRef.current?.contentWindow) return
      if (event.origin !== widget.origin) return
      const { data } = event
      if (!data || typeof data !== 'object' || data.from !== 'timely') return
      if (data.action === 'ready') setStatus('ready')
      else if (data.action === 'confirm-close') close()
    }
    window.addEventListener('message', onMessage)

    return () => {
      window.removeEventListener('message', onMessage)
      body.style.overflow = previousOverflow
    }
  }, [widget, close])

  useEffect(() => {
    if (widget) closeButtonRef.current?.focus()
  }, [widget])

  // Until the booking page is ready, the close button and Escape are ours, and a page that never
  // says ready (blocked, offline, broken) gets a way out after READY_TIMEOUT_MS.
  useEffect(() => {
    if (!widget || status === 'ready') return undefined
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close()
    }
    document.addEventListener('keydown', onKeyDown)
    const timer =
      status === 'loading'
        ? window.setTimeout(() => setStatus('slow'), READY_TIMEOUT_MS)
        : undefined
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      window.clearTimeout(timer)
    }
  }, [widget, status, close])

  // From here the booking page handles closing itself, including asking before it loses details.
  useEffect(() => {
    if (widget && status === 'ready') iframeRef.current?.focus()
  }, [widget, status])

  if (!widget) return null
  const isReady = status === 'ready'
  const title = widget.options.iframeTitle ?? DEFAULT_TITLE

  return createPortal(
    <div style={rootStyle} data-testid='timely-root'>
      {!isReady && (
        <div
          style={overlayStyle}
          role='dialog'
          aria-modal='true'
          aria-label={title}
        >
          <button
            ref={closeButtonRef}
            type='button'
            aria-label='Close'
            onClick={close}
            style={closeButtonStyle}
          >
            <CloseIcon width={18} height={18} aria-hidden='true' />
          </button>
          <Loader
            width={75}
            height={57}
            role='img'
            aria-label='Loading'
            style={{ width: 75, height: 57 }}
          />
          {status === 'slow' && (
            <div style={slowCardStyle} role='alert'>
              This is taking longer than usual.
              <br />
              <a
                href={widget.src}
                target='_blank'
                rel='noopener'
                // Opened here: closing removes the link, and a removed link isn't followed.
                onClick={(event) => {
                  event.preventDefault()
                  window.open(widget.src, '_blank', 'noopener')
                  close()
                }}
                style={linkStyle}
              >
                Open in a new tab
              </a>
            </div>
          )}
        </div>
      )}
      <iframe
        ref={iframeRef}
        id='timely-iframe'
        src={widget.src}
        title={title}
        // Not visibility: hidden, so the page can already put focus in its window while it loads.
        style={{
          ...iframeStyle,
          opacity: isReady ? 1 : 0,
          pointerEvents: isReady ? 'auto' : 'none'
        }}
        tabIndex={isReady ? 0 : -1}
      />
    </div>,
    document.body
  )
}

type TimelyProviderProps = {
  children?: React.ReactNode
}

/** Mount once near the app's root; openPopupWidget draws the booking window through it. */
export const TimelyProvider: React.FC<TimelyProviderProps> = ({ children }) => (
  <Fragment>
    {children}
    <TimelyWidget />
  </Fragment>
)

/** Opens the booking window. Does nothing if one is already open. */
export const openPopupWidget = (options: TimelyWidgetProps): void => {
  if (typeof window === 'undefined') return
  if (openHandler) {
    openHandler(options)
    return
  }
  // No TimelyProvider to draw the window in; the booking page also works in a tab of its own.
  window.open(
    buildBookingUrl(options, window.location).toString(),
    '_blank',
    'noopener'
  )
}

/** Closes the booking window, if one is open. */
export const closePopupWidget = (): void => {
  closeHandler?.()
}
