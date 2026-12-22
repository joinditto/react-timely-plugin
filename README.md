# @ditto-insurance/react-timely

Opens Ditto's booking window on top of any Ditto React app. The customer books a call, closes the
window, and is back where they were.

The window is the website's own booking page, `https://joinditto.in/tools/book-a-call/`, shown in
a full-screen, see-through iframe. The page draws its own window and backdrop.

## Install

```sh
yarn add @ditto-insurance/react-timely
```

Needs React and React DOM 16.8 to 19.

## Use

Mount `TimelyProvider` once near the root of the app:

```tsx
import { TimelyProvider } from '@ditto-insurance/react-timely'

export const App = () => (
  <TimelyProvider>
    <Routes />
  </TimelyProvider>
)
```

Open the window from a button. Keep a real link on it, so customers can still book if the app's
code fails to load:

```tsx
import { openPopupWidget } from '@ditto-insurance/react-timely'

const BOOKING_PAGE =
  'https://joinditto.in/tools/book-a-call/?origin_cta=dwa-help'

export const PickATime = () => (
  <a
    href={BOOKING_PAGE}
    onClick={(event) => {
      event.preventDefault()
      openPopupWidget({ url: BOOKING_PAGE, product: 'Health' })
    }}
  >
    Pick a suitable time
  </a>
)
```

### Options

| Option        | Type                 | Notes                                                                                    |
| ------------- | -------------------- | ---------------------------------------------------------------------------------------- |
| `url`         | `string`             | The booking page, with your app's `origin_cta`. Required.                                |
| `product`     | `'Health' \| 'Term'` | Chooses the product up front. Anything else is left out.                                 |
| `onClose`     | `() => void`         | Runs once the window has closed, however it was closed.                                  |
| `iframeTitle` | `string`             | Read out by screen readers. Defaults to "Book a call with Ditto".                        |
| `embed`       | `Embed`              | Overrides `embed_domain`, `embed_path` or `embed_type`. Rarely needed.                   |
| `utm`         | `Utm`                | Raw values; they are encoded for you. **Ditto's own apps should send none** (see below). |
| `prefill`     | `Prefill`            | Deprecated. Only `prefill.product` is read.                                              |

`closePopupWidget()` closes the window from code. Calling `openPopupWidget` while a window is open
does nothing, so a double tap opens one window.

### What the plugin adds to the URL

| Param          | Value                                                             |
| -------------- | ----------------------------------------------------------------- |
| `embed_domain` | `window.location.host`, port included, e.g. `app.joinditto.in`    |
| `embed_path`   | `window.location.pathname` with IDs replaced by `:id` (see below) |
| `embed_type`   | `popup`                                                           |
| `product`      | `Health` or `Term`, when given                                    |

Every value is encoded, and the URL's own params (such as `origin_cta`) are kept.

**IDs are removed from `embed_path`.** It ends up in the booking's record and in analytics, and app
addresses carry record IDs, such as `/health/status/:policyId`. Any path segment with a digit in it,
or 20 or more characters long, becomes `:id`; the query and hash are dropped. So
`/health/status/8f14e45f-…` is sent as `/health/status/:id`. `scrubPath` is exported if you need the
same rule elsewhere.

**No personal details.** A name, phone or email in the URL would reach CDN logs and every tracking
script on the booking page, so `prefill.name`, `.phone` and `.email` are never sent.

**No `utm_*` from Ditto apps.** A new set replaces the campaign that first brought the customer in.
Use your app's own `origin_cta` instead.

## How it works

1. `openPopupWidget` adds a full-screen iframe to `document.body`, with a loader and a close button
   over it, and stops the page behind it from scrolling.
2. The booking page posts `{ from: 'timely', action: 'ready' }` once its window is up. The plugin
   removes its loader, shows the iframe and moves focus into it.
3. The booking page posts `{ from: 'timely', action: 'confirm-close' }` when the customer closes the
   window. The plugin removes the iframe, restores scrolling, returns focus to the button that
   opened it and calls `onClose`.

A message counts only if it comes from the plugin's own iframe **and** from the booking page's
origin. Messages from any other page or frame are ignored.

Until `ready`, the close button and Escape close the window. If `ready` hasn't arrived after 10
seconds (the page is blocked, offline or broken), the plugin offers **Open in a new tab**. The
customer is never stuck.

Without a mounted `TimelyProvider`, `openPopupWidget` opens the booking page in a new tab.

### Letting a new app show the booking page

The booking page lets only named apps frame it. Before using this plugin in a new app, ask the
website team to add the app's origin to the booking page's allowed list, and give the app its own
`origin_cta` so its bookings can be told apart.

## Upgrading from 1.x

- The fixed-size modal and `react-modal` are gone. The window is now full-screen, and the booking
  page lays itself out by the screen's width.
- `react-dom` is now a peer dependency.
- `onClose` is now called. 1.x ignored it.
- `utm` and `embed` values are now encoded for you. Pass raw values: anything you encoded yourself
  will be encoded twice.
- `prefill` is ignored apart from `prefill.product`. Use `product`.
- Point `url` at `https://joinditto.in/tools/book-a-call/?origin_cta=<your-app>`, not a Timely
  address.
- The plugin no longer posts `{ from: 'react-timely', action: 'close' }` into the iframe.

## Develop

```sh
yarn install
yarn test        # unit tests, lint and build
yarn start       # rebuilds dist on change
```

`dist/` is committed: run `yarn build` and commit it with your change.

The example app plays a Ditto app's part. Run the website locally on port 7000, then:

```sh
cd example && yarn install && yarn start   # http://localhost:3002
```

Set `REACT_APP_BOOKING_URL` to point it at another booking page.
