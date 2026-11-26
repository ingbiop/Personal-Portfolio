# Íngrid Palomino — Personal Portfolio

Personal portfolio of **Íngrid Palomino**, web developer with a background in digital marketing, paid media and BI, based in Barcelona.

Built with plain HTML, CSS and JavaScript — no frameworks, no build step.

## Features

- **Mobile-first and responsive** — designed for phones first, with breakpoints at 725 px and 1024 px.
- **Trilingual (CA · ES · EN)** — language switcher with the choice remembered in `localStorage`; falls back to the browser language.
- **Accessible** — semantic landmarks, skip link, visible focus states, labelled form fields, `aria-live` form feedback and `prefers-reduced-motion` support.
- **Single design system** — colours, spacing and type scale defined as CSS custom properties.
- **Contact form** with client-side validation.

## Sections

| # | Section | Content |
|---|---------|---------|
| — | Hero | Name, role, short intro, key figures |
| 01 | About me | Background and languages |
| 02 | What I do | Digital marketing, web development, data & analytics |
| 03 | Tools & technologies | Marketing, web and data/BI stacks |
| 04 | Featured projects | EndinsART, paid media, KPI dashboards |
| 05 | Experience & education | Career timeline and studies |
| 06 | What colleagues say | LinkedIn recommendations |
| 07 | Contact | LinkedIn, GitHub and contact form |

## Tech stack

- HTML5 (semantic)
- CSS3 (custom properties, grid, flexbox, `clamp()`, media queries)
- Vanilla JavaScript
- [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans) and [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) via Google Fonts

## Project structure

```
.
├── index.html            # Single-page site
├── css/
│   └── styles.css        # Design tokens, layout and components
├── js/
│   └── main.js           # Translations, language switcher, contact form
├── assets/
│   └── img/
│       └── retrat.png    # Portrait (transparent background)
├── docs/
│   └── wireframes/       # Desktop/tablet and mobile wireframes
└── README.md
```

## Run locally

No installation needed. Open `index.html` in a browser, or serve the folder:

```bash
# any static server works, for example:
python -m http.server 8000
# then visit http://localhost:8000
```

## Contact form setup

The form opens the visitor's email client (`mailto:`). Set the destination address at the top of [`js/main.js`](js/main.js):

```js
const CONTACT_EMAIL = 'you@example.com';
```

Until it is set, the form validates the fields and shows a notice instead of sending.

## Wireframes

Wireframes of the final design, showing layout and section order at each breakpoint.

<table>
  <tr>
    <th align="center">Desktop / tablet</th>
    <th align="center">Mobile</th>
  </tr>
  <tr>
    <td valign="top" align="center"><img src="docs/wireframes/wireframe-desktop.png" alt="Desktop and tablet wireframe" width="420"></td>
    <td valign="top" align="center"><img src="docs/wireframes/wireframe-mobile.png" alt="Mobile wireframe" width="180"></td>
  </tr>
</table>

## Author

**Íngrid Palomino Pérez** — [LinkedIn](https://www.linkedin.com/in/ingrid-palomino-perez) · [GitHub](https://github.com/ingbiop)
