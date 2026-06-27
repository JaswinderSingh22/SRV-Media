# Premier Schools Exhibition — Landing Page

Frontend assignment submission for SRV Media. A responsive landing page built with semantic HTML5, custom CSS (BEM), and vanilla JavaScript.

## Tech Stack

- HTML5 (semantic markup, W3C-valid structure)
- CSS3 (no frameworks) — `base.css`, `layout.css`, `style.css`
- Vanilla JavaScript (ES modules)

## Features

- **Hero:** Dual-axis image slider with auto-play, swipe, pause on hover, and accessible controls
- **Participating schools:** Continuous marquee with alternating left/right rows; pauses on hover/focus
- **Choose the school:** Four-card grid on desktop; horizontal swipe slider with pagination dots on mobile
- **Exhibition highlights:** Accessible horizontal slider with five cards and indicator navigation
- **Accessibility:** Skip-to-content link, ARIA carousel roles, keyboard support, `prefers-reduced-motion` support

## Project Structure

```text
/
├── assets/
│   ├── icons/
│   └── images/
├── css/
│   ├── base.css
│   ├── layout.css
│   └── style.css
├── js/
│   ├── main.js
│   └── modules/
│       ├── hero-slider.js
│       └── sticky-header.js
├── index.html
└── README.md
```

## Setup

Open `index.html` in a browser, or serve the folder with any static file server:

```bash
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.

## Browser Support

Chrome, Firefox, Safari, Edge (latest two versions), and mobile browsers on iOS/Android.
