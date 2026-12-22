import '@testing-library/jest-dom'

import { act, fireEvent, render, screen } from '@testing-library/react'
import React from 'react'

import {
  READY_TIMEOUT_MS,
  TimelyProvider,
  closePopupWidget,
  openPopupWidget
} from './timely'

const BOOKING = 'https://joinditto.in/tools/book-a-call/?origin_cta=dwa-help'
const ORIGIN = 'https://joinditto.in'

const getIframe = () =>
  document.getElementById('timely-iframe') as HTMLIFrameElement | null

const post = (
  data: unknown,
  { origin = ORIGIN, source }: { origin?: string; source?: Window | null } = {}
) => {
  act(() => {
    window.dispatchEvent(
      new MessageEvent('message', {
        data,
        origin,
        source: source === undefined ? getIframe()?.contentWindow : source
      })
    )
  })
}

const renderApp = () =>
  render(
    <TimelyProvider>
      <button type='button'>Pick a suitable time</button>
    </TimelyProvider>
  )

const open = (options: Partial<Parameters<typeof openPopupWidget>[0]> = {}) => {
  act(() => openPopupWidget({ url: BOOKING, ...options }))
}

afterEach(() => {
  act(() => closePopupWidget())
  jest.useRealTimers()
})

it('opens the booking page in a full-screen iframe with the app’s page', () => {
  renderApp()
  open()
  const src = new URL(getIframe()!.src)
  expect(src.origin + src.pathname).toBe(
    'https://joinditto.in/tools/book-a-call/'
  )
  expect(src.searchParams.get('origin_cta')).toBe('dwa-help')
  expect(src.searchParams.get('embed_domain')).toBe(window.location.host)
  expect(src.searchParams.get('embed_type')).toBe('popup')
  expect(getIframe()!.style.position).toBe('absolute')
  expect(screen.getByTestId('timely-root').style.position).toBe('fixed')
})

it('shows a loader and close button until the page says ready, then hands over', () => {
  renderApp()
  open()
  expect(screen.getByLabelText('Loading')).toBeInTheDocument()
  expect(screen.getByRole('button', { name: 'Close' })).toHaveFocus()
  expect(getIframe()!.style.opacity).toBe('0')

  post({ from: 'timely', action: 'ready' })

  expect(screen.queryByLabelText('Loading')).not.toBeInTheDocument()
  expect(
    screen.queryByRole('button', { name: 'Close' })
  ).not.toBeInTheDocument()
  expect(getIframe()!.style.opacity).toBe('1')
  expect(getIframe()).toHaveFocus()
})

it('closes on confirm-close, calls onClose and returns focus to the button', () => {
  const onClose = jest.fn()
  renderApp()
  const button = screen.getByRole('button', { name: 'Pick a suitable time' })
  button.focus()
  open({ onClose })
  post({ from: 'timely', action: 'ready' })

  post({ from: 'timely', action: 'confirm-close' })

  expect(getIframe()).toBeNull()
  expect(onClose).toHaveBeenCalledTimes(1)
  expect(button).toHaveFocus()
})

it.each([
  ['another origin', { origin: 'https://evil.com' }],
  ['a lookalike origin', { origin: 'https://joinditto.in.evil.com' }],
  ['another window, right origin', { source: window }],
  ['no source', { source: null }]
])('ignores messages from %s', (_, from) => {
  const onClose = jest.fn()
  renderApp()
  open({ onClose })
  post({ from: 'timely', action: 'confirm-close' }, from)
  post({ from: 'timely', action: 'ready' }, from)
  expect(getIframe()).not.toBeNull()
  expect(screen.getByLabelText('Loading')).toBeInTheDocument()
  expect(onClose).not.toHaveBeenCalled()
})

it('ignores messages it does not know', () => {
  renderApp()
  open()
  post('confirm-close')
  post(null)
  post({ from: 'other', action: 'confirm-close' })
  post({ from: 'timely', action: 'close' })
  expect(getIframe()).not.toBeNull()
})

it('closes on the close button and on Escape while loading', () => {
  const onClose = jest.fn()
  renderApp()
  open({ onClose })
  fireEvent.click(screen.getByRole('button', { name: 'Close' }))
  expect(getIframe()).toBeNull()

  open({ onClose })
  fireEvent.keyDown(document, { key: 'Escape' })
  expect(getIframe()).toBeNull()
  expect(onClose).toHaveBeenCalledTimes(2)
})

it('leaves Escape to the booking page once it is ready', () => {
  renderApp()
  open()
  post({ from: 'timely', action: 'ready' })
  fireEvent.keyDown(document, { key: 'Escape' })
  expect(getIframe()).not.toBeNull()
})

it('offers a new tab when the page never says ready', () => {
  jest.useFakeTimers()
  const windowOpen = jest.spyOn(window, 'open').mockImplementation(() => null)
  const onClose = jest.fn()
  renderApp()
  open({ onClose })
  expect(screen.queryByText('Open in a new tab')).not.toBeInTheDocument()

  act(() => {
    jest.advanceTimersByTime(READY_TIMEOUT_MS)
  })
  const link = screen.getByText('Open in a new tab')
  expect(link).toHaveAttribute('href', getIframe()!.src)

  fireEvent.click(link)
  expect(windowOpen).toHaveBeenCalledWith(
    expect.stringContaining(BOOKING),
    '_blank',
    'noopener'
  )
  expect(getIframe()).toBeNull()
  expect(onClose).toHaveBeenCalledTimes(1)
  windowOpen.mockRestore()
})

it('still hands over if ready arrives after the fallback shows', () => {
  jest.useFakeTimers()
  renderApp()
  open()
  act(() => {
    jest.advanceTimersByTime(READY_TIMEOUT_MS)
  })
  post({ from: 'timely', action: 'ready' })
  expect(screen.queryByText('Open in a new tab')).not.toBeInTheDocument()
  expect(getIframe()!.style.opacity).toBe('1')
})

it('opens only one window on a double tap', () => {
  renderApp()
  act(() => {
    openPopupWidget({ url: BOOKING })
    openPopupWidget({ url: `${BOOKING}&second=1` })
  })
  expect(document.querySelectorAll('#timely-iframe')).toHaveLength(1)
  expect(getIframe()!.src).not.toContain('second=1')
})

it('starts fresh when opened again after closing', () => {
  renderApp()
  open()
  post({ from: 'timely', action: 'ready' })
  post({ from: 'timely', action: 'confirm-close' })
  open()
  expect(screen.getByLabelText('Loading')).toBeInTheDocument()
})

it('holds the page still while open and restores its own overflow after', () => {
  document.body.style.overflow = 'scroll'
  renderApp()
  open()
  expect(document.body.style.overflow).toBe('hidden')
  act(() => closePopupWidget())
  expect(document.body.style.overflow).toBe('scroll')
  document.body.style.overflow = ''
})

it('opens the page in a new tab when no TimelyProvider is mounted', () => {
  const windowOpen = jest.spyOn(window, 'open').mockImplementation(() => null)
  openPopupWidget({ url: BOOKING })
  expect(windowOpen).toHaveBeenCalledTimes(1)
  const url = new URL(windowOpen.mock.calls[0][0] as string)
  expect(url.searchParams.get('embed_domain')).toBe(window.location.host)
  windowOpen.mockRestore()
})
