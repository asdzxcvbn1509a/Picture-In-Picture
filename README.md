# Picture in Picture

A small web app that captures your screen with `getDisplayMedia` and pops it into a floating Picture-in-Picture window using the [Picture-in-Picture API](https://developer.mozilla.org/en-US/docs/Web/API/Picture-in-Picture_API).

Built with vanilla HTML, CSS, and JavaScript — no build step, no dependencies.

## Features

- **Screen capture** via `navigator.mediaDevices.getDisplayMedia()`
- **Picture-in-Picture** floating window that stays on top of other apps
- **Responsive UI** — fluid layout that adapts from mobile to desktop
- **Live status feedback** — clear messages for sharing, cancellation, errors, and unsupported browsers
- **Glassmorphism design** with gradient accents, smooth transitions, and accessible focus states
- **Reduced-motion** preference respected

## Demo

1. Click **Share Screen** and pick a window, tab, or display.
2. The preview appears inside the card.
3. Click **Open PiP** to detach the preview into a floating window you can drag anywhere.

## Getting started

No installation needed. Just open the page in a supported browser.

```bash
# Option 1: open the file directly
open index.html        # macOS
start index.html       # Windows

# Option 2: serve it locally (recommended)
npx serve .
# or
python -m http.server 8000
```

Then visit `http://localhost:8000` (or whichever port your server prints).

> Some browsers require a secure context (HTTPS or `localhost`) for screen capture, so opening over `file://` may not work — use a local server.

## Browser support

| Feature | Chrome / Edge | Firefox | Safari |
| --- | --- | --- | --- |
| `getDisplayMedia` | Yes | Yes | Yes |
| `requestPictureInPicture` | Yes | No | Yes (14+) |

The app degrades gracefully and surfaces a status message when a feature is unavailable.

## Project structure

```
Picture in Picture/
├── index.html    # Markup and layout
├── style.css     # Theme, responsive design, animations
└── script.js     # Screen capture + PiP logic
```

## How it works

1. **Request a stream** — `navigator.mediaDevices.getDisplayMedia({ video: true })` returns a `MediaStream` of the chosen surface.
2. **Attach to a video element** — the stream is set as `video.srcObject` and played as soon as metadata loads.
3. **Enter Picture-in-Picture** — `video.requestPictureInPicture()` detaches the video into a floating system window.
4. **Listen for end events** — the app reacts to the `ended` track event (user stops sharing) and `leavepictureinpicture` to keep UI state in sync.

## Customization

The look-and-feel is driven by CSS custom properties at the top of [style.css](style.css):

```css
:root {
    --accent: #6366f1;
    --bg-start: #0f172a;
    --radius: 18px;
    /* ... */
}
```

Tweak the accent color, radii, or background to retheme the app.

## License

MIT — use it however you like.
