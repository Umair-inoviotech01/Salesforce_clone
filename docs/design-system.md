# Design System — Phase 2

Educational Salesforce.com marketing-site clone. Not affiliated with Salesforce, Inc.

## Font choices (substitutes)

| Role | Salesforce (proprietary) | Our substitute | Why |
| --- | --- | --- | --- |
| Display / headlines | ITC Avant Garde | **Outfit** (Google Fonts) | Geometric, rounded, friendly; similar display feel |
| Body / UI | Salesforce Sans | **Source Sans 3** (Google Fonts) | Clean humanist sans; readable at 16px; open license |

We do **not** bundle or redistribute Salesforce Sans or ITC Avant Garde.

## Color tokens

Defined in `client/src/index.css` under `@theme` as `--color-sf-*`.

| Token | Hex | Source |
| --- | --- | --- |
| `sf-blue` | `#00A1E0` | Classic Cloud Blue (brand references) |
| `sf-blue-deep` | `#022AC0` | Verified hero gradient start |
| `sf-blue-bright` | `#066AFE` | Verified hero gradient mid |
| `sf-navy` | `#032D60` | Verified heading / strong text |
| `sf-navy-ink` | `#023248` | Verified button text on light CTAs |
| `sf-teal` | `#04E1CB` | Verified accent labels |
| `sf-purple` | `#730393` | Verified promo banner |
| `sf-violet` | `#7C3AED` | Verified accent card |
| `sf-yellow` | `#FCC003` | Verified accent card |
| `sf-soft-blue` | `#90D0FE` | Verified section background |
| `sf-wash` | `#EAF5FE` | Verified light wash |
| `sf-mist` | `#ECEFF3` | Verified light CTA hover |
| `sf-text` | `#080707` | Verified body text |
| `sf-text-secondary` | `#5C6B73` | Estimated secondary text |
| `sf-border` | `#D8DEE6` | Estimated border |

## Layout widths (Phase 0)

- Page: **1440px** (`container-page`)
- Content: **1152px** (`container-content`)
- Narrow: **1024px** (`container-narrow`)
- Prose: **768px** (`container-prose`)

## How to use in components

```jsx
import Button from '../components/ui/Button.jsx';

<section className="section container-page">
  <h2 className="text-display-2">Headline</h2>
  <p className="text-lead">Supporting copy</p>
  <Button variant="primary">Start for free</Button>
  <article className="card card-interactive">…</article>
</section>
```

### Button variants

`primary` · `secondary` · `outline` · `light` · `ghost`

### Card classes

`card` · `card-lg` · `card-muted` · `card-interactive`

## Responsive breakpoints

Uses Tailwind defaults: `sm` 640 · `md` 768 · `lg` 1024 · `xl` 1280 · `2xl` 1440.

Prefer utility classes (`md:grid-cols-3`) and container helpers over one-off media queries.
