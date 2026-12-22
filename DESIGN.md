---
name: BidFlat Auditor
version: "2.0"
aesthetic: Precision Audit Desk (Swiss archival instrument, light-first daylight utility)
csp_policy: "default-src 'none'; connect-src 'self'; script-src 'self'; style-src 'self'; font-src 'self'; img-src 'self' data:; base-uri 'none'; form-action 'none'; object-src 'none'"
colors:
  canvas: "#F7F8F7"
  surface: "#FFFFFF"
  surface_subtle: "#EFF2F0"
  surface_hover: "#EDF4F0"
  surface_dark: "#12201B"
  ink_primary: "#141C19"
  ink_secondary: "#46544F"
  ink_muted: "#596862"
  ink_inverse: "#FFFFFF"
  ink_inverse_muted: "#BDD0C7"
  ink_inverse_accent: "#7CE0B0"
  brand_primary: "#115E42"
  brand_primary_hover: "#0C4A33"
  brand_tint: "#EAF4EF"
  brand_tint_border: "#9BCAB6"
  action_dark: "#18221F"
  action_dark_hover: "#0E1513"
  border_subtle: "#DCE2DF"
  border_default: "#C5CEC9"
  border_input: "#7A8882"
  border_strong: "#687771"
  focus_ring: "#C2410C"
  status_missing_answer_bg: "#FEF2F2"
  status_missing_answer_border: "#F6C7C3"
  status_missing_answer_text: "#9E1C14"
  status_missing_answer_num: "#B42318"
  status_missing_evidence_bg: "#FFFBEB"
  status_missing_evidence_border: "#F3D58D"
  status_missing_evidence_text: "#854A00"
  status_missing_evidence_num: "#945200"
  status_formula_bg: "#F5F3FF"
  status_formula_border: "#D4C7F7"
  status_formula_text: "#5B2D90"
  status_formula_num: "#63329E"
  status_verify_bg: "#ECFDF5"
  status_verify_border: "#A7DFC5"
  status_verify_text: "#0F5132"
  status_duplicate_bg: "#EEF2FF"
  status_duplicate_border: "#C7D2FE"
  status_duplicate_text: "#2E3A8C"
typography:
  font_primary: '"IBM Plex Sans", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif'
  font_license: "SIL OFL 1.1 (self-hosted local Latin .woff2 subsets in /fonts/; zero external CDN)"
  weights:
    regular: 400
    medium: 500
    semibold: 600
  sizes:
    wordmark: "1.125rem"
    title_mobile: "1.5rem"
    title_desktop: "1.75rem"
    heading: "1.25rem"
    body: "1rem"
    sm: "0.875rem"
  line_heights:
    title: 1.2
    heading: 1.3
    body: 1.55
    sm: 1.45
  measure_max: "65ch"
  numeric_variant: "tabular-nums"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  base: "16px"
  lg: "24px"
  xl: "32px"
  section_gap_mobile: "32px"
  section_gap_desktop: "44px"
  container_max: "1240px"
  gutter_mobile: "16px"
  gutter_desktop: "32px"
radii:
  control: "6px"
  card: "12px"
  pill: "999px"
  mark: "6px"
motion:
  fast: "140ms"
  base: "180ms"
  easing: "cubic-bezier(0.2, 0, 0, 1)"
  reduced_motion: "disable all transitions and smooth scrolling"
components:
  header:
    height_min: "60px"
    background: "{colors.canvas}"
    border_bottom: "1px solid {colors.border_subtle}"
  dropzone:
    min_height: "140px"
    background: "{colors.canvas}"
    background_active: "{colors.brand_tint}"
    border: "1.5px dashed {colors.border_strong}"
    border_active: "1.5px solid {colors.brand_primary}"
    radius: "{radii.card}"
  panel:
    background: "{colors.surface}"
    border: "1px solid {colors.border_default}"
    radius: "{radii.card}"
    padding_desktop: "{spacing.lg}"
    padding_mobile: "{spacing.base}"
  button_primary:
    background: "{colors.brand_primary}"
    background_hover: "{colors.brand_primary_hover}"
    text: "{colors.ink_inverse}"
    min_height: "44px"
    radius: "{radii.control}"
  button_export:
    background: "{colors.action_dark}"
    background_hover: "{colors.action_dark_hover}"
    text: "{colors.ink_inverse}"
    min_height: "44px"
    radius: "{radii.control}"
  button_secondary:
    background: "{colors.surface}"
    background_hover: "{colors.surface_hover}"
    border: "1px solid {colors.border_strong}"
    text: "{colors.ink_primary}"
    min_height: "44px"
    radius: "{radii.control}"
  status_pill:
    font_size: "{typography.sizes.sm}"
    font_weight: "{typography.weights.medium}"
    radius: "{radii.pill}"
    padding: "3px 10px"
---

# BidFlat Auditor Design System (`DESIGN.md`)

## 1. Overview

BidFlat Auditor is an independent, MIT-licensed, zero-upload browser QA tool for multi-tab `.xlsx` security questionnaires and commercial RFPs. B2B founders and small sales engineering teams drop a sensitive buyer spreadsheet into their browser tab, immediately spot missing answers, missing evidence, cross-tab duplicate questions, and formula cells (with zero workbook bytes ever leaving the browser), inspect and filter rows, and export a formula-safe compliance matrix CSV.

### Why v1 Looked Like a Wireframe (Audit of Current Live Build)
1. **Unstyled typography:** Oversized `76px` `Georgia` headings paired with raw `Arial` body copy read like a bare HTML prototype.
2. **Harsh monochrome green-on-mint palette:** Saturated `#085640` text across every paragraph, border, and heading paired with `#acf1c2` mint blocks left zero distinction between neutral body text, structural borders, primary controls, and semantic audit statuses.
3. **Hero bloat before the tool:** Over 200 px above the fold went to a billboard heading and decorative mint `.badge` before the bare browser-default `Choose File` input appeared.
4. **Unscannable summary slabs:** Both the Audit Summary and Savings Calculator dumped multi-metric outputs into single wrapped text strings inside heavy `#085640` dark green boxes, omitting per-tab coverage, evidence-column status, and answer/evidence previews.

### v2 Visual Direction: Precision Audit Desk
BidFlat v2 adopts the calm, high-contrast authority of a Swiss security ledger and modern engineering instrument:
- **Format-first opening:** Opens immediately into the working two-column `.xlsx` audit workspace above the fold on desktop (`1440x960`) and clean dropzone-first flow on mobile (`390x844`). Zero marketing hero banner, zero eyebrow kickers, zero decorative pill badges, zero nested card-in-card cages.
- **Restrained brand evolution:** Retains BidFlat's forest-green heritage as a disciplined deep spruce (`#115E42`) reserved strictly for the brand mark, primary CTA, and active states, while shifting all body copy to deep carbon-graphite (`#141C19`) on crisp cool archival paper (`#F7F8F7`) and white (`#FFFFFF`) work panels.
- **Unified semantic audit language:** The four audit states (`Missing answer`, `Missing evidence`, `Formula, check manually`, `Verify`) plus `Cross-tab duplicate` share one distinct, WCAG-AA verified color map across both the Audit Summary readouts and the Review Queue pills.
- **Zero-external-CDN CSP compliance:** Every font subset (`.woff2`), geometric SVG mark, and utility icon is self-hosted or inline. Zero third-party CDNs, zero trackers, zero paid assets ($0 spend).

---

## 2. Colors

All color tokens below are mathematically verified against WCAG 2.1 (`>= 4.5:1` for normal text, `>= 3.0:1` for UI borders and controls).

### CSS Custom Properties (`:root`)

```css
:root {
  /* Surfaces */
  --bg-canvas: #F7F8F7;
  --bg-surface: #FFFFFF;
  --bg-subtle: #EFF2F0;
  --bg-hover: #EDF4F0;
  --bg-dark: #12201B;

  /* Ink */
  --ink-primary: #141C19;
  --ink-secondary: #46544F;
  --ink-muted: #596862;
  --ink-inverse: #FFFFFF;
  --ink-inverse-muted: #BDD0C7;
  --ink-inverse-accent: #7CE0B0;

  /* Brand & Actions */
  --brand-primary: #115E42;
  --brand-primary-hover: #0C4A33;
  --brand-tint: #EAF4EF;
  --brand-tint-border: #9BCAB6;
  --action-dark: #18221F;
  --action-dark-hover: #0E1513;

  /* Borders & Focus */
  --border-subtle: #DCE2DF;
  --border-default: #C5CEC9;
  --border-input: #7A8882;
  --border-strong: #687771;
  --focus-ring: #C2410C;

  /* Semantic Audit Statuses */
  --status-error-bg: #FEF2F2;
  --status-error-border: #F6C7C3;
  --status-error-text: #9E1C14;
  --status-error-num: #B42318;

  --status-warn-bg: #FFFBEB;
  --status-warn-border: #F3D58D;
  --status-warn-text: #854A00;
  --status-warn-num: #945200;

  --status-formula-bg: #F5F3FF;
  --status-formula-border: #D4C7F7;
  --status-formula-text: #5B2D90;
  --status-formula-num: #63329E;

  --status-ok-bg: #ECFDF5;
  --status-ok-border: #A7DFC5;
  --status-ok-text: #0F5132;

  --status-dup-bg: #EEF2FF;
  --status-dup-border: #C7D2FE;
  --status-dup-text: #2E3A8C;
}
```

### Verified WCAG 2.1 Contrast Matrix

| Role | Foreground | Background | Ratio | Standard |
| --- | --- | --- | --- | --- |
| Primary body ink on canvas | `#141C19` | `#F7F8F7` | 16.30:1 | AAA |
| Primary body ink on white surface | `#141C19` | `#FFFFFF` | 17.36:1 | AAA |
| Secondary ink on canvas / surface | `#46544F` | `#F7F8F7` / `#FFFFFF` | 7.47:1 / 7.95:1 | AAA |
| Muted ink on subtle well | `#596862` | `#EFF2F0` | 5.20:1 | AA |
| Primary button label | `#FFFFFF` | `#115E42` | 7.77:1 | AAA |
| Export button label | `#FFFFFF` | `#18221F` | 16.31:1 | AAA |
| Calculator primary figures | `#FFFFFF` | `#12201B` | 16.82:1 | AAA |
| Calculator label accent | `#7CE0B0` | `#12201B` | 10.53:1 | AAA |
| Calculator footnote text | `#BDD0C7` | `#12201B` | 10.42:1 | AAA |
| Missing answer pill / KPI numeral | `#9E1C14` / `#B42318` | `#FEF2F2` / `#FFFFFF` | 7.30:1 / 6.57:1 | AA+ |
| Missing evidence pill / KPI numeral | `#854A00` / `#945200` | `#FFFBEB` / `#FFFFFF` | 6.80:1 / 6.06:1 | AA+ |
| Formula review pill / KPI numeral | `#5B2D90` / `#63329E` | `#F5F3FF` / `#FFFFFF` | 8.61:1 / 8.47:1 | AAA |
| Verify pill | `#0F5132` | `#ECFDF5` | 8.89:1 | AAA |
| Cross-tab duplicate tag | `#2E3A8C` | `#EEF2FF` | 8.94:1 | AAA |
| Keyboard focus ring | `#C2410C` | `#FFFFFF` / `#F7F8F7` | 5.18:1 / 4.86:1 | AA |
| Form input border (UI component) | `#7A8882` | `#FFFFFF` | 3.70:1 | AA UI |

### Color Usage Rules
- **Neutral dominance:** At least 85% of viewport area stays in `--bg-canvas`, `--bg-surface`, and `--bg-subtle`.
- **Single brand accent:** `--brand-primary` (`#115E42`) is used for the geometric mark, the primary workspace action (`Run 3-tab sample audit`), the waitlist submit button (`Join waitlist`), active dropzone borders, links on hover, and the `3px` top accent line on the Audit Summary panel.
- **Zero status-color bleed:** Semantic red, amber, violet, and indigo appear only on matching audit status counts, status pills, duplicate indicators, and destructive deletion controls. When an audit count is `0`, render the numeral in `--ink-muted` (`#596862`) so active gaps stand out immediately.

---

## 3. Typography

### Self-Hosted Font Strategy (Strict Zero-External-CDN CSP)
Use **1 single font family** across three weights: **IBM Plex Sans** (SIL Open Font License 1.1, $0), self-hosted as Latin-only `.woff2` files inside `/fonts/` (~22 KB per weight, ~66 KB total). IBM Plex Sans was engineered for technical instruments and tables, offers unmistakable `0`/`O` and `1`/`l` legibility for row coordinates and deletion codes, and includes native OpenType tabular numerals (`tnum`).

Update the CSP `<meta>` tag in `index.html` (and any response headers) to permit local self-hosted fonts only:

```html
<meta http-equiv="Content-Security-Policy"
  content="default-src 'none'; connect-src 'self'; script-src 'self'; style-src 'self'; font-src 'self'; img-src 'self' data:; base-uri 'none'; form-action 'none'; object-src 'none'">
```

Self-hosted `@font-face` declarations in `style.css` (with crisp native fallback if an offline copy omits `/fonts/`):

```css
@font-face {
  font-family: "IBM Plex Sans";
  src: url("fonts/ibm-plex-sans-latin-400.woff2") format("woff2");
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: "IBM Plex Sans";
  src: url("fonts/ibm-plex-sans-latin-500.woff2") format("woff2");
  font-weight: 500;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: "IBM Plex Sans";
  src: url("fonts/ibm-plex-sans-latin-600.woff2") format("woff2");
  font-weight: 600;
  font-style: normal;
  font-display: swap;
}
```

Fallback stack: `"IBM Plex Sans", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif`. Never add a monospace font family; apply `font-variant-numeric: tabular-nums` globally on `body` so every metric readout, row number, currency delta, and deletion code aligns cleanly.

### Type Scale (Strictly Capped)
Below the exempt opening `<h1>` and header wordmark, the entire page uses **exactly 3 sizes** (`20px`, `16px`, `14px`) and **zero text below `14px`** (`0.875rem`, comfortably above the `13px` floor). Setting `--text-body` to `16px` (`1rem`) also prevents automatic iOS Safari zoom on `<input>` and `<select>` controls without introducing an extra mobile size step.

| Token | Size | Weight | Line Height | Tracking | Usage |
| --- | --- | --- | --- | --- | --- |
| `--text-wordmark` (exempt) | `18px` (`1.125rem`) | `600` | `1.2` | `-0.02em` | Header `BidFlat` wordmark |
| `--text-title` (exempt) | `24px` mobile / `28px` desktop (`1.5rem` / `1.75rem`) | `600` | `1.2` | `-0.025em` | Opening `<h1>`, Calculator primary USD figures |
| `--text-heading` | `20px` (`1.25rem`) | `600` | `1.3` | `-0.015em` | All `<h2>` section/panel headings, Plan prices, Audit Summary KPI numerals |
| `--text-body` | `16px` (`1rem`) | `400` / `500` | `1.55` | `0` | Body prose, list items, form labels (`500`), inputs, selects, buttons (`500`), table question text (`500`) |
| `--text-sm` | `14px` (`0.875rem`) | `400` / `500` | `1.45` | `0` | Header utility links, helper hints, KPI labels, tab-coverage tags, domain breakdown, table column headers (`500`), compact Answer/Evidence previews, status pills (`500`), footer |

### Typography Guardrails
- **Measure:** Cap all explanatory paragraphs and callout copy at `max-width: 65ch`.
- **Sentence case everywhere:** Use sentence case on all headings, column headers, buttons, labels, and status pills. Zero tracked-out `ALL CAPS` micro-labels.
- **Whole headlines:** Never split `<h1>` or `<h2>` with `<br><em>` italic stunts or decorative numeric prefixes (`01`, `02`).

---

## 4. Layout

### Grid & Container Architecture
- **Page container:** `max-width: 1240px; margin-inline: auto; padding-inline: clamp(16px, 3vw, 32px); padding-bottom: 56px;`
- **Section rhythm:** Major sections are separated by `margin-top: clamp(32px, 4vw, 44px); padding-top: clamp(24px, 3vw, 32px); border-top: 1px solid var(--border-subtle);` so whitespace and crisp `1px` hairlines define hierarchy without wrapping entire page bands in boxes.
- **Format-first opening (`y = 0` to `y = 960` on desktop):**
  1. Compact `60px` header (`y = 0..60`).
  2. Tight tool title strip (`padding-top: 24px`, `margin-bottom: 20px`): single-line `<h1>` + 1-sentence subtitle (`<= 20` words). Zero giant vertical hero padding.
  3. Two-column Audit Workspace starts around `y = 165px`, fitting the entire `.xlsx` dropzone, `Run 3-tab sample audit` button, `Audit Summary` 5-metric readout, per-tab coverage list, domain breakdown, and `Export matrix CSV` button cleanly above the `960px` fold on `1440x960` desktop, with the top of `Review queue` visible to anchor scrolling.

### Breakpoints & Viewport Adaptation

| Breakpoint | Layout Behavior |
| --- | --- |
| Desktop (`>= 1024px`, verified at `1440x960`) | Audit Workspace: 2-column grid `minmax(0, 1fr) minmax(0, 1.15fr)` (`gap: 24px`). Audit Summary KPIs: 5-column horizontal readout strip. Review Queue filter bar: single responsive row (`Search` flex `2`, `Status`/`Domain`/`Tab` flex `1`, `Duplicates only` auto). Savings Calculator: `minmax(0, 0.9fr) minmax(0, 1.1fr)`. Proposed Cloud Plans: 2 equal columns. Waitlist form: 2-column grid (`gap: 18px 20px`). |
| Tablet (`768px` to `1023px`) | Audit Workspace stacks to 1 column (`gap: 20px`) below `920px` so the 5-metric summary strip never cramps. Filter toolbar wraps cleanly into 2 balanced rows. Waitlist form remains 2 columns down to `768px`. |
| Mobile (`<= 767px`, verified at `390x844`) | Single-column flow throughout (`16px` horizontal padding). Header hides the secondary pipe tagline to stay on 1 clean line (`BidFlat` left, `GitHub` + `Waitlist` right). Audit Summary KPIs flow in a 2-column grid (5th item `Formula reviews` spans cleanly or aligns in 2-col pairs with balanced rhythm). Review Queue switches from `<table>` grid to stacked mobile cards with hairline separators (zero horizontal scroll). Waitlist form stacks to 1 column with full-width `44px+` controls and submit button. |

### Container Queries
Apply `container-type: inline-size` to `.workspace-summary` and `.calc-card` so the KPI strip and side-by-side savings columns adapt automatically to their own panel width (`@container (max-width: 460px)` switches KPI grid to 2 columns and calculator comparison to stacked rows).

---

## 5. Elevation & Depth

BidFlat uses **flat architectural layering** rather than blurry drop shadows, reinforcing its precision-ledger character:
- **Level 0 (Canvas):** `--bg-canvas` (`#F7F8F7`), zero shadow.
- **Level 1 (Working Panels & Table Frame):** `--bg-surface` (`#FFFFFF`) with `1px solid var(--border-default)` and a barely perceptible grounding shadow `0 1px 2px rgba(20, 28, 25, 0.04)`.
- **Level 2 (Interactive Hover / Active Dropzone):** Subtle border darkening (`--border-strong` or `--brand-primary`) and crisp background shift (`--bg-hover` or `--brand-tint`). Zero floating neon glows.
- **Level 3 (Dark Comparison Well):** `--bg-dark` (`#12201B`) reserved solely for the Savings Calculator readout panel so the annual savings numbers anchor visually without competing with the white Audit Summary workspace above it.
- **No card-in-card cages:** Inside the Audit Summary panel, separate the KPI strip, per-tab coverage list, and domain breakdown using `--bg-subtle` (`#EFF2F0`) surface tinting and `1px solid var(--border-subtle)` horizontal rules, never nested bordered cards.

---

## 6. Shapes

- **Panels & Dropzone (`--radius-card: 12px`):** Calm, engineered corner radius matching modern B2B developer and security tools.
- **Buttons, Inputs, Selects (`--radius-control: 6px`):** Crisp tactile controls that sit cleanly inside `12px` panels (`12px - 6px` nested harmony).
- **Status Pills & Tab Chips (`--radius-pill: 999px` for status pills; `6px` for compact tab-coverage chips):** Distinct geometry prevents tab-coverage items from visually colliding with audit status pills.
- **Brand Mark (`--radius-mark: 6px`):** Rounded square icon frame (`28x28px`) housing geometric matrix bars.

### Inline SVG Brand Mark & Utility Icons (Zero External Assets)

**BidFlat Geometric Mark (`28x28px` inline SVG for Header):**
Two offset flat workbook bars plus a resolved check-block accent in `#34D399` inside a `#115E42` frame. Under 420 bytes.

```html
<svg class="brand-mark" width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
  <rect width="28" height="28" rx="6" fill="#115E42"/>
  <rect x="6" y="7" width="16" height="3" rx="1.5" fill="#FFFFFF"/>
  <rect x="6" y="12.5" width="11" height="3" rx="1.5" fill="#FFFFFF" fill-opacity="0.82"/>
  <rect x="6" y="18" width="9" height="3" rx="1.5" fill="#FFFFFF" fill-opacity="0.64"/>
  <rect x="17.5" y="16.5" width="4.5" height="4.5" rx="1.25" fill="#7CE0B0"/>
</svg>
```

**Matching Inline SVG Favicon (`<link rel="icon">` in `<head>`, CSP-safe under `img-src 'self' data:`):**
```html
<link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28'%3E%3Crect width='28' height='28' rx='6' fill='%23115E42'/%3E%3Crect x='6' y='7' width='16' height='3' rx='1.5' fill='%23fff'/%3E%3Crect x='6' y='12.5' width='11' height='3' rx='1.5' fill='%23fff' fill-opacity='.82'/%3E%3Crect x='6' y='18' width='9' height='3' rx='1.5' fill='%23fff' fill-opacity='.64'/%3E%3Crect x='17.5' y='16.5' width='4.5' height='4.5' rx='1.25' fill='%237CE0B0'/%3E%3C/svg%3E">
```

**Utility Inline Icons (`18x18px`, `stroke="currentColor"`, `stroke-width="1.75"`, `aria-hidden="true"`):**
- **Upload workbook icon (Dropzone):** Simple sheet outline with upward arrow.
- **Download CSV icon (`Export matrix CSV` button):** Simple tray with downward arrow.
- **Chevron icon (`Delete my waitlist entry` `<summary>`):** Simple right-pointing `16x16` chevron rotating `90deg` when `details[open]`.

---

## 7. Motion & Micro-interaction

- **Explicit properties only (never `transition: all`):**
  - Buttons & links: `transition: background-color 140ms cubic-bezier(0.2, 0, 0, 1), border-color 140ms cubic-bezier(0.2, 0, 0, 1), color 140ms cubic-bezier(0.2, 0, 0, 1);`
  - Dropzone drag-over: `transition: background-color 140ms cubic-bezier(0.2, 0, 0, 1), border-color 140ms cubic-bezier(0.2, 0, 0, 1);`
  - Disclosure chevron: `transition: transform 180ms cubic-bezier(0.2, 0, 0, 1);`
- **Tactile drag-and-drop feedback:** Dragging a file over the dropzone applies `.is-dragover` (switches border from dashed `--border-strong` to solid `--brand-primary` and background to `--brand-tint`). Dropping a valid `.xlsx` triggers immediate `Reading workbook...` status feedback in `#source`.
- **Plan jump highlight:** Clicking `Join Team waitlist` or `Join Studio waitlist` smoothly scrolls to `#waitlist`, focuses `#role`, updates `#waitlist h2`, and applies a crisp 1-second tint pulse on `#budget` so the pre-selected budget change is unmistakable.
- **Reduced motion requirement:**
  ```css
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after {
      transition-duration: 0.01ms !important;
      animation-duration: 0.01ms !important;
      scroll-behavior: auto !important;
    }
  }
  ```

---

## 8. Voice & Content Strategy

### Brand Voice
Direct, technical, grounded, and transparent. Speaks like a calm senior sales engineer handing a clean checklist to a founder before a buyer deadline.
- **Zero hype or unshipped claims:** Never claim AI drafting, SIG Lite/CAIQ template auto-mapping, `.docx`/`.xls` parsing, or compliance certification. Always state clearly that BidFlat performs presence and structure checks only.
- **Zero punctuation clutter:** Zero em dashes or spaced en dashes anywhere in HTML, CSS content, or JS strings. Use periods, colons, parentheses, or plain hyphens (`$39-49`, `$79-99`).
- **Clear privacy proof without defensive jargon:** State plainly what stays in the browser (`.xlsx` workbooks, filters, CSV exports) versus what touches `/api/waitlist` (only the optional 5-question waitlist form and deletion requests).

### Finalized UI Copy Blueprint (Exact Strings)

| Area | Element | Finalized Copy |
| --- | --- | --- |
| Document `<title>` | Title | `BidFlat Auditor: Local QA for Excel RFPs and security questionnaires` |
| Header | Brand + tagline | `BidFlat` · `Zero-upload browser audit` |
| Header | Nav links | `GitHub (MIT)` · `Waitlist` |
| Opening bar | `<h1>` | `Find gaps in your RFP workbook` |
| Opening bar | Subtitle | `Check multi-tab .xlsx security questionnaires locally for missing answers, missing evidence, duplicates, and formulas.` |
| Audit Workspace (Left) | `<h2>` | `Audit a workbook` |
| Audit Workspace (Left) | Dropzone title | `Drop a .xlsx workbook here, or browse files` |
| Audit Workspace (Left) | Dropzone sub-line | `Up to 5 MB. Processed entirely in your browser tab.` |
| Audit Workspace (Left) | Primary button (`#sample`) | `Run 3-tab sample audit` |
| Audit Workspace (Left) | Secondary link | `Download sample.xlsx` |
| Audit Workspace (Left) | Headers hint | `Matches sheets with a Question (or Request, Prompt, Requirement, Description, Item) and Answer (or Response) column, plus optional Evidence or Reference. Formulas are flagged, never evaluated.` |
| Audit Workspace (Right) | Default `#source` | `Example · Security tab` (updates to `Sample audit · 3 tabs` or `Workbook audit · Read X of Y tabs`) |
| Audit Workspace (Right) | Export button (`#export`) | `Export matrix CSV` |
| Audit Workspace (Right) | 5 KPI labels | `Questions`, `Unanswered`, `Missing evidence`, `Cross-tab duplicates`, `Formula reviews` |
| Audit Workspace (Right) | Tab coverage heading | `Tab coverage` |
| Audit Workspace (Right) | Tab coverage statuses | `Read · {N} rows · Evidence col` / `Read · {N} rows · No evidence col` / `Skipped (hidden)` / `Skipped (no headers)` |
| Audit Workspace (Right) | Domain heading | `Suggested domains` |
| Audit Workspace (Right) | Scope note | `Presence checks only. Verify answer accuracy and supporting documents yourself.` |
| Review Queue | `<h2>` | `Review queue` |
| Review Queue | Explanatory line | `Cross-tab duplicates match normalized questions repeated across two or more tabs. Domains are keyword suggestions. CSV export includes all rows.` |
| Review Queue | Filter controls | `Search` (`Search questions, answers, or evidence`), `Status` (`All statuses`), `Domain` (`All domains`), `Tab` (`All tabs`), `Duplicates only` |
| Review Queue | Table headers | `Source`, `Question and response`, `Domain`, `Review` |
| Review Queue | Preview labels | `Answer:` (fallback `Empty` or `Formula cell`), `Evidence:` (fallback `Missing` when tab has evidence column, or `No evidence column` when absent) |
| Review Queue | Pagination (`#more`) | `Show 20 more rows` |
| Review Queue | Empty filter state | `No rows match the current filters.` + button `Reset filters` |
| Savings Calculator | `<h2>` | `Compare against your current RFP tool` |
| Savings Calculator | Helper text | `Enter an annual Loopio or Responsive subscription to compare against proposed flat-rate BidFlat pricing.` |
| Savings Calculator | Input label (`#annual`) | `Annual subscription in USD` |
| Savings Calculator | Result panel heading | `Estimated annual difference` |
| Savings Calculator | Result columns | `vs Team ($588/yr)` / `vs Studio ($1,188/yr)` |
| Savings Calculator | Result footnote | `Entered annual cost minus 12 monthly payments. Features and workflows differ.` |
| Proposed Cloud Plans | `<h2>` | `Proposed cloud plans` |
| Proposed Cloud Plans | Sub-copy | `Flat monthly price per team. Joining the waitlist is free, with no checkout.` |
| Proposed Cloud Plans | Card 1 (`#team`) | `Team` / `$49 / month` / `5 questionnaires or 500 questions per month` / Button: `Join Team waitlist` |
| Proposed Cloud Plans | Card 2 (`#studio`) | `Studio` / `$99 / month` / `25 questionnaires or 2,500 questions per month` / Button: `Join Studio waitlist` |
| Waitlist | `<h2>` | `Join the waitlist` (updates to `Team $49 waitlist` or `Studio $99 waitlist`) |
| Waitlist | Privacy callout | `Your .xlsx file and CSV export stay 100% in your browser. Only joining this optional waitlist sends your five answers and email to /api/waitlist. Leave out client names and confidential details. Responses are used for product planning and BidFlat updates, expire within 12 months, and return a private deletion code so you can remove your entry sooner.` |
| Waitlist | Form fields | `Who answers and how many per month?` (`#role`), `Which format is most common?` (`#format`), `What slows you down most?` (`#pain`), `What monthly budget could you commit?` (`#budget`: `Self-host only ($0)`, `$39-49`, `$79-99`, `Replacing a $300+ plan`), `What made your last questionnaire difficult?` (`#note`), `Email for updates` (`#email`) |
| Waitlist | Submit (`#confirm`) | `Join waitlist` |
| Waitlist | Deletion disclosure | `<summary>Delete my waitlist entry</summary>` / Label: `Private deletion code` (`#token`) / Button: `Delete my entry` |
| Footer | Left / Right | `BidFlat · MIT licensed · Files stay in this browser.` / `MIT license` |

*Engineering sync note:* Replace `$39–49` and `$79–99` en-dash option strings with plain ASCII hyphens (`$39-49`, `$79-99`) consistently in both `index.html` and the `#team`/`#studio` click handler when wiring the v2 UI.

---

## 9. Components

### 9.1 Header Bar
- **Structure:** `<header class="site-header">` with `display: flex; align-items: center; justify-content: space-between; min-height: 60px; border-bottom: 1px solid var(--border-subtle);`.
- **Left group:** Inline SVG `28x28` mark + `<strong>BidFlat</strong>` + desktop-only subtle vertical divider (`1px solid var(--border-default)`, height `16px`) + `Zero-upload browser audit` (`14px`, `--ink-secondary`).
- **Right group:** `<nav aria-label="Primary">` containing two `44px`-tall touch-friendly links: `GitHub (MIT)` (linking to the MIT repository or `LICENSE` download) and `Waitlist` (`href="#waitlist"`).

### 9.2 Audit Workspace (Above the Fold)
Two-column grid (`grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr); gap: 24px; align-items: stretch;`).

#### Left Panel: `.workspace-input` (`Audit a workbook`)
- White card (`--bg-surface`, `1px solid var(--border-default)`, `12px` radius, `24px` padding).
- **Tactile Dropzone (`.dropzone`):**
  - Wraps `<input type="file" id="file" accept=".xlsx" class="sr-only">` inside a clickable `<label for="file" class="dropzone">` so clicking anywhere, pressing `Enter`/`Space`, or dragging a `.xlsx` file over the entire `140px`-tall surface triggers file selection.
  - Shows centered upload SVG icon (`24x24`, `--brand-primary`), bold prompt (`Drop a .xlsx workbook here, or browse files`), and muted sub-line (`Up to 5 MB. Processed entirely in your browser tab.`).
  - Focus state: `:focus-within` renders `3px solid var(--focus-ring)` with `outline-offset: 2px` around the dropzone container.
  - Drag-over state (`.is-dragover`): solid `1.5px solid var(--brand-primary)` border and `--brand-tint` background.
  - Loaded filename feedback: Displays a compact inline filename line (`Loaded: sample.xlsx · 2.6 KB`) inside the dropzone once a user selects a file, with `Choose another .xlsx` prompt.
- **Action row:** `display: flex; flex-wrap: wrap; align-items: center; gap: 16px; margin-top: 16px;`:
  - Primary solid button `#sample` (`Run 3-tab sample audit`, `--brand-primary` bg, `#FFFFFF` text, `min-height: 44px`, `padding: 0 18px`).
  - Subtle secondary link (`Download sample.xlsx`, `14px`, `--ink-secondary`, `min-height: 44px` flex-centered hit target, underline on hover).
- **Supported headers hint:** Positioned cleanly at the bottom of the panel with `margin-top: 16px; padding-top: 14px; border-top: 1px solid var(--border-subtle); font-size: var(--text-sm); color: var(--ink-secondary);`.

#### Right Panel: `.workspace-summary` (`Audit Summary`)
- White card (`--bg-surface`, `1px solid var(--border-default)`, `border-top: 3px solid var(--brand-primary)`, `12px` radius, `24px` padding, `container-type: inline-size`).
- **Header row:** `<h2 id="source">` on the left paired with prominent `#export` (`Export matrix CSV`, `--action-dark` `#18221F` fill, `#FFFFFF` text, inline download icon, `min-height: 44px`, disabled opacity `0.45` with `cursor: not-allowed` when 0 rows).
- **5-Metric Readout Strip (`#stats`):**
  - `display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); background: var(--bg-canvas); border: 1px solid var(--border-subtle); border-radius: 8px; margin-top: 16px;` (drops to 2 columns via `@container (max-width: 480px)`).
  - Each metric cell (`padding: 12px 10px; border-right: 1px solid var(--border-subtle)`):
    - Numeral on top (`20px`, `600`, `tabular-nums`, semantic color when `> 0`, `--ink-muted` when `0`; `Questions` always `--ink-primary`).
    - Sentence-case label below (`14px`, `--ink-secondary`, `line-height: 1.25`).
- **Per-Tab Coverage List (`#tab-coverage`):**
  - Rendered beneath a hairline divider (`margin-top: 16px; padding-top: 14px; border-top: 1px solid var(--border-subtle);`).
  - Label `Tab coverage` (`14px`, `500`, `--ink-primary`), followed by a wrapping flex list (`gap: 8px`) of compact rectangular `6px`-radius chips (`background: var(--bg-subtle); padding: 6px 10px; font-size: 14px;`):
    - Read tab with evidence column: green dot (`8px` `#115E42`) + `Security · 3 rows · Evidence col`.
    - Read tab without evidence column: green dot + `Questionnaire · 12 rows · No evidence col` (muted tail text explaining why `Missing evidence` is not flagged on that sheet).
    - Skipped tab (`skipped-hidden` or `skipped-no-headers`): muted gray dot (`#7A8882`) + `Instructions · Skipped (no headers)` or `Lookup · Skipped (hidden)`.
- **Domain Breakdown (`#breakdown`):**
  - Hairline divider + `Suggested domains` label + inline wrapping list of `Domain count` pairs (`gap: 6px 14px`, `14px`, `--ink-secondary`, numeral in `500` `--ink-primary`).
- **Honesty footer:** `14px` `--ink-muted` line at bottom (`Presence checks only. Verify answer accuracy and supporting documents yourself.`).

### 9.3 Review Queue & Filter Toolbar
- **Header row:** `<h2>Review queue</h2>` on left + `<output id="count" aria-live="polite">` (`Showing 9 of 9 rows`) on right (`14px`, `500`, `--ink-secondary`).
- **Filter Toolbar (`.filter-bar`):**
  - Single subtle container (`background: var(--bg-subtle); border: 1px solid var(--border-subtle); border-radius: 10px; padding: 12px; display: flex; flex-wrap: wrap; gap: 12px; align-items: end;`).
  - **5 Controls (all `min-height: 44px`, `16px` font, `#FFFFFF` fill, `1px solid var(--border-input)`, `6px` radius):**
    1. `Search` (`#search`, `type="search"`, `flex: 2 1 220px`, placeholder `Search questions, answers, or evidence`).
    2. `Status` (`#status`, `<select>`, `flex: 1 1 155px`).
    3. `Domain` (`#domain`, `<select>`, `flex: 1 1 165px`).
    4. `Tab` (`#tab`, `<select>`, `flex: 1 1 140px`, dynamically populated from read tabs).
    5. `Duplicates only` (`<label class="toggle-control">` wrapping `<input type="checkbox" id="duplicates-only">`, `min-height: 44px`, white pill/button surface that switches to `--status-dup-bg` + `--status-dup-border` + `--status-dup-text` when checked).
- **Data Table (`.review-table-wrap`):**
  - Crisp white framed table (`background: var(--bg-surface); border: 1px solid var(--border-default); border-radius: 10px; overflow: hidden; margin-top: 14px;`).
  - Header row (`<thead>`): `--bg-subtle` background, `14px` `500` `--ink-secondary`, `padding: 12px 14px`, sentence case, bottom border `1px solid var(--border-default)`.
  - Column widths on desktop: `Source` (`15%`), `Question and response` (`47%`), `Domain` (`16%`), `Review` (`22%`).
  - Body rows (`tbody tr`): `border-bottom: 1px solid var(--border-subtle)`, subtle row hover `#FAFBFB`, vertical align top, `padding: 14px`.
  - **Cell 1 (`Source`):** `Security · 2` (`14px`, `500`, `--ink-secondary`, `tabular-nums`, `overflow-wrap: anywhere`). Wrap long tab names and keep the row number visible without clipping or ellipsis.
  - **Cell 2 (`Question and response`):**
    - Question text: `16px`, `500`, `--ink-primary`, `line-height: 1.45`.
    - Compact metadata stack (`margin-top: 6px; display: grid; gap: 2px; font-size: 14px; color: var(--ink-secondary);`):
      - `Answer:` value (capped to 2 lines via `-webkit-line-clamp: 2`, or italicized/muted `Empty` / `Formula cell`).
      - `Evidence:` value (capped to 1 line, or muted `Missing` when tab has evidence column).
  - **Cell 3 (`Domain`):** Plain `14px` `--ink-secondary` text (zero pill clutter).
  - **Cell 4 (`Review`):**
    - Semantic status pill (`display: inline-flex; align-items: center; padding: 3px 10px; border-radius: 999px; font-size: 14px; font-weight: 500; border: 1px solid ...;`).
    - When `dup === 'Yes'`, render a second stacked pill (`margin-top: 6px`) with `--status-dup-bg`, `--status-dup-border`, `--status-dup-text`: `Cross-tab duplicate`.
- **Mobile Table (`<= 680px`):**
  - Hide `<thead>` visually (`position: absolute; clip-path: inset(100%); width: 1px; overflow: hidden;`).
  - Each `<tr>` renders as a stacked block (`padding: 16px; display: grid; grid-template-columns: 1fr auto; gap: 8px 12px;`):
    - Top-left: `Source` (`Security · 2`); Top-right: `Domain`.
    - Middle full-width (`grid-column: 1 / -1`): `Question` + compact Answer & Evidence preview.
    - Bottom full-width (`grid-column: 1 / -1`, flex wrap `gap: 8px`): Status pill + optional `Cross-tab duplicate` pill side by side.
- **Pagination (`#more`):** Secondary outline button centered below table (`margin-top: 16px; min-height: 44px; width: 100%` on mobile, `width: auto` on desktop).

### 9.4 Savings Calculator
- 2-column grid (`grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr); gap: 24px; align-items: center;`).
- **Left:** `<h2>Compare against your current RFP tool</h2>`, concise 1-sentence description, and USD numeric input (`#annual`) with an integrated leading `$` prefix adornment inside a unified input wrapper (`min-height: 44px`, `tabular-nums`, `16px`).
- **Right (`.calc-card`):** Dark spruce card (`--bg-dark` `#12201B`, `12px` radius, `24px` padding, `container-type: inline-size`):
  - Heading: `Estimated annual difference` (`14px`, `500`, `--ink-inverse-accent` `#7CE0B0`).
  - Two clean comparison columns separated by `1px solid rgba(255, 255, 255, 0.14)` (`margin-top: 14px; display: grid; grid-template-columns: 1fr 1fr; gap: 20px;`):
    - Left figure (`#delta-team`): `$14,412` (`28px`, `600`, `#FFFFFF`, `tabular-nums`) + sub-label `vs Team ($588/yr)`.
    - Right figure (`#delta-studio`): `$13,812` (`28px`, `600`, `#FFFFFF`, `tabular-nums`) + sub-label `vs Studio ($1,188/yr)`.
    - Keep an accessible `<output id="delta">` (or live region wrapping both figures) so screen readers and existing tests read the update cleanly.
  - Footnote (`14px`, `--ink-inverse-muted` `#BDD0C7`, `margin-top: 14px`): `Entered annual cost minus 12 monthly payments. Features and workflows differ.`

### 9.5 Proposed Cloud Plans
- 2-column equal grid (`grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px;`).
- Each plan card (`--bg-surface`, `1px solid var(--border-default)`, `12px` radius, `24px` padding, flex column with `justify-content: space-between; gap: 18px;`):
  - Top row: Plan title (`Team` / `Studio`, `20px`, `600`) paired with flat monthly price (`$49 / month` / `$99 / month`, `20px`, `600`, `--brand-primary`, `tabular-nums`).
  - Middle copy (`16px`, `--ink-secondary`): Exact verified monthly allowance (`5 questionnaires or 500 questions per month` / `25 questionnaires or 2,500 questions per month`) + quiet note `Free waitlist, no checkout.` (`14px`, `--ink-muted`).
  - Bottom CTA (`#team`, `#studio`): Secondary outline button (`Join Team waitlist` / `Join Studio waitlist`, `min-height: 44px`, full-width on mobile, auto-width on desktop) that pre-selects `#budget`, updates `#waitlist h2`, and moves focus to `#role`.

### 9.6 Optional 5-Question Waitlist & Deletion Disclosure
- **Privacy & retention callout:** Subtle surface bar (`background: var(--bg-subtle); border-left: 3px solid var(--brand-primary); border-radius: 0 8px 8px 0; padding: 14px 16px; margin-bottom: 24px; max-width: 65ch; font-size: 14px; color: var(--ink-secondary);`).
- **2-Column Desktop Form Grid (`#waitlist form`):**
  - `display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px 20px; max-width: 880px;` (stacks to 1 column at `<= 767px`).
  - Every field uses an explicit `<label for="...">` (`14px`, `500`, `--ink-primary`, `margin-bottom: 6px`) paired with a crisp `#FFFFFF` input/select (`16px`, `min-height: 44px`, `padding: 10px 12px`, `border: 1px solid var(--border-input)`, `6px` radius).
  - Action row (`grid-column: 1 / -1; display: flex; flex-wrap: wrap; align-items: center; gap: 16px; margin-top: 6px;`):
    - Primary solid submit button `#confirm` (`Join waitlist`, `--brand-primary`, `#FFFFFF`, `min-height: 44px`).
    - Live status `<output role="status" id="receipt">` (`14px`, `500`, `--ink-primary`).
  - Deletion code callout (`#codes`, hidden until success): Highlighted neutral-emerald notice (`background: var(--status-ok-bg); border: 1px solid var(--status-ok-border); border-radius: 8px; padding: 12px 14px; font-size: 14px; color: var(--status-ok-text); max-width: 65ch;`) so users clearly spot and save their private deletion code.
- **Self-Service Deletion Disclosure (`<details class="delete-disclosure">`):**
  - Separated by `margin-top: 24px; padding-top: 16px; border-top: 1px solid var(--border-subtle); max-width: 640px;`.
  - `<summary>` styled as a clean `44px`-tall interactive row with rotating `16x16` chevron SVG (`Delete my waitlist entry`, `14px`, `500`, `--ink-secondary`).
  - Expanded `#remove` form: inline horizontal flex layout on desktop (`#token` input `flex: 1` + destructive-outline button `Delete my entry` in `--status-error-text` `#9E1C14` with `--status-error-border`, `min-height: 44px`) + `<output role="status" id="removed">`.

---

## 10. Do's and Don'ts

### Do
- **Do** open straight into the interactive `.xlsx` dropzone and live Audit Summary panel above the fold.
- **Do** self-host the three Latin `.woff2` weights of IBM Plex Sans under `/fonts/` and add `font-src 'self'` to the CSP header.
- **Do** map all four review statuses and cross-tab duplicates consistently across the Audit Summary numerals and Review Queue status pills.
- **Do** show per-tab coverage (read vs skipped-hidden vs skipped-no-headers) and evidence-column presence so users immediately understand why a sheet was skipped or why `Missing evidence` did or did not trigger.
- **Do** enforce `>= 44x44px` touch targets, visible `#C2410C` focus rings (`:focus-visible`), `tabular-nums`, and `prefers-reduced-motion` across desktop (`1440x960`) and mobile (`390x844`).

### Don't
- **Don't** load Google Fonts, external icon CDNs, analytics scripts, or third-party images (strict CSP `default-src 'none'`).
- **Don't** add a marketing hero banner, eyebrow micro-labels above headings, decorative non-interactive pills above headings, fake `LIVE` status dots, or nested card-in-card borders.
- **Don't** render any text smaller than `14px` (zero `< 13px` micro-text anywhere on the page) or mix in a third monospace font family.
- **Don't** use saturated mint (`#acf1c2`) button slabs or dark-green-on-cream body copy; keep body ink neutral graphite (`#141C19`).
- **Don't** use em dashes or spaced en dashes in UI copy, and never claim unshipped capabilities (AI drafting, SIG Lite templates, `.docx`/`.xls` parsing, or automated compliance verification).
