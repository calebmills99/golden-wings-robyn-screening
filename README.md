# Golden Wings Robyn – GitHub Pages Launchpad

This repository now hosts a lightweight, static landing page for the Golden Wings Robyn documentary campaign. Everything is
plain HTML, CSS, and a sprinkle of vanilla JavaScript so you can deploy to GitHub Pages (or any static host) without
relying on Webflow exports or site-builder lock-in.

## ✨ Highlights

- **Single-page layout** built with accessible, semantic HTML.
- **Shared styling** powered by `assets/css/styles.css`—no build tools required.
- **Launch countdown** handled by a tiny script in `assets/js/main.js`.
- **Newsletter capture block** that you can wire to your preferred email provider.
- **Charter snapshot** summarizing the Golden Wingers Intergalactic League principles.

## 🚀 Deploy on GitHub Pages

1. Fork or clone this repository.
2. Push the contents to your `main` branch (or enable Pages from a `gh-pages` branch).
3. In GitHub, open **Settings → Pages** and choose the branch + `/ (root)` directory.
4. Wait for the Pages build to finish—your site will appear at `https://<username>.github.io/<repo>/`.

That’s it. No dependencies, no build step.

## 🛠️ Customize

| Area | File(s) | Notes |
| --- | --- | --- |
| Hero copy, story highlights, timeline items | [`index.html`](index.html) | Edit text and links directly. |
| Colors, typography, layout | [`assets/css/styles.css`](assets/css/styles.css) | Adjust CSS variables at the top for quick theme tweaks. |
| Launch countdown | [`assets/js/main.js`](assets/js/main.js) | Update the `data-countdown-date` attribute in the HTML. |
| Newsletter form | [`index.html`](index.html) | Replace the `action` attribute with Mailchimp, ConvertKit, Buttondown, etc. |

## 📦 Repository Layout

```
.
├── assets/
│   ├── css/
│   │   └── styles.css    # Global styles for the landing page
│   └── js/
│       └── main.js       # Countdown + smooth scrolling helpers
├── index.html            # Single-page site for GitHub Pages
├── analytics/            # Legacy analytics snippets (optional)
├── api/                  # Legacy integration notes (optional)
└── ...                   # Additional historical assets and experiments
```

Feel free to prune any legacy folders you no longer need—the landing page only depends on the files listed above.

## 🤝 Contributing

Issues and pull requests are welcome! Open an issue if you have questions about adapting the layout or want to share
improvements. And if you launch the campaign, we’d love to celebrate with you—Slay Mode forever. ✈️
