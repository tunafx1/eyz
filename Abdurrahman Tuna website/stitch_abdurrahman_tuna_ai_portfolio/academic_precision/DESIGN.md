---
name: Academic Precision
colors:
  surface: '#f7f9fb'
  surface-dim: '#d8dadc'
  surface-bright: '#f7f9fb'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f4f6'
  surface-container: '#eceef0'
  surface-container-high: '#e6e8ea'
  surface-container-highest: '#e0e3e5'
  on-surface: '#191c1e'
  on-surface-variant: '#414942'
  inverse-surface: '#2d3133'
  inverse-on-surface: '#eff1f3'
  outline: '#717971'
  outline-variant: '#c0c9bf'
  surface-tint: '#326947'
  primary: '#326947'
  on-primary: '#ffffff'
  primary-container: '#96d0a7'
  on-primary-container: '#235a3a'
  inverse-primary: '#9ad4aa'
  secondary: '#6052a8'
  on-secondary: '#ffffff'
  secondary-container: '#b0a2fe'
  on-secondary-container: '#423388'
  tertiary: '#545f73'
  on-tertiary: '#ffffff'
  tertiary-container: '#b8c3db'
  on-tertiary-container: '#455064'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#b5f0c5'
  primary-fixed-dim: '#9ad4aa'
  on-primary-fixed: '#00210f'
  on-primary-fixed-variant: '#185131'
  secondary-fixed: '#e6deff'
  secondary-fixed-dim: '#c9beff'
  on-secondary-fixed: '#1b0062'
  on-secondary-fixed-variant: '#48398e'
  tertiary-fixed: '#d8e3fb'
  tertiary-fixed-dim: '#bcc7de'
  on-tertiary-fixed: '#111c2d'
  on-tertiary-fixed-variant: '#3c475a'
  background: '#f7f9fb'
  on-background: '#191c1e'
  surface-variant: '#e0e3e5'
  deep-emerald: '#2D5A43'
  indigo-subtle: '#EBE9F5'
  graphite: '#334155'
typography:
  display-lg:
    fontFamily: Hanken Grotesk
    fontSize: 64px
    fontWeight: '800'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-xl:
    fontFamily: Hanken Grotesk
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-xl-mobile:
    fontFamily: Hanken Grotesk
    fontSize: 36px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-lg:
    fontFamily: Hanken Grotesk
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-sm:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1.4'
    letterSpacing: 0.05em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1280px
  gutter: 24px
  margin-mobile: 20px
  section-gap: 120px
---

## Brand & Style

This design system is tailored for a professional portfolio in the field of education and psychometrics. The brand personality is **authoritative yet innovative**, balancing the rigorous demands of measurement and evaluation with a forward-thinking technological edge.

The chosen aesthetic is **Minimalist-Modern with Tonal Depth**. It prioritizes extreme clarity and legibility through generous whitespace (breatheability) and high-contrast typography, reflecting the precision of data analysis. Subtle glassmorphism and soft shadows are used sparingly to introduce a premium, "next-gen" feel without compromising the professional integrity required for educational consultancy. The visual narrative communicates expertise, reliability, and technical fluency.

## Colors

The palette is derived from the established green of the "Eğitimde Yapay Zeka" identity but is elevated for a personal brand. 

- **Primary Green (#96D0A7):** Represents growth and innovation in education. It is used for action states, highlights, and success indicators.
- **Secondary Indigo (#403186):** Extracted from the core brand to provide depth. It acts as the anchor for serious professional content and key interactive components.
- **Neutral Surface (#F8FAFC):** A cool, slightly blue-tinted white that prevents eye strain and feels more modern than pure white.
- **Tertiary Slate (#1E293B):** Used for primary text in light mode to ensure AAA accessibility standards while maintaining a softer look than pure black.

For **Dark Mode**, the surfaces shift to a deep Slate/Charcoal palette, utilizing the Primary Green as a vibrant accent to maintain brand recognition against dark backgrounds.

## Typography

The typography system is engineered for maximum readability of technical and academic content.

- **Headlines:** **Hanken Grotesk** provides a sharp, contemporary, and engineered feel. Tight letter-spacing in larger sizes conveys a high-end editorial look.
- **Body:** **Inter** is utilized for its supreme legibility in long-form text, critical for describing methodologies and evaluation results.
- **Labels/Data:** **JetBrains Mono** is used for small metadata, labels, and "metric" style information to reinforce the "technological/assessment" aspect of the brand.

Large display type should be used sparingly to create a clear hierarchy between section headers and descriptive paragraphs.

## Layout & Spacing

This system uses a **Fixed Grid with Fluid Behavior**. The layout is built on a 12-column grid for desktop with a maximum content width of 1280px to prevent excessive line lengths in educational articles.

- **Vertical Rhythm:** A strict 8px base unit drives all padding and margins. 
- **Section Gaps:** Significant vertical spacing (120px on desktop) is used to distinguish between portfolio projects and service offerings, ensuring the user's focus remains on one topic at a time.
- **Mobile Adaptivity:** On mobile devices, margins shrink to 20px, and the 12-column grid collapses into a single-column layout. Component padding is slightly reduced to maximize screen real estate for text content.

## Elevation & Depth

To maintain a "Premium Professional" feel, depth is created through **Tonal Layering and Soft Ambient Shadows**.

- **Surface Levels:** The primary background is the lowest level. Cards and containers sit on a secondary level, distinguished by a subtle 1px border (#E2E8F0 in light mode) or a very soft, diffused shadow (0px 4px 20px rgba(0,0,0, 0.04)).
- **Interactive States:** Hovering over a card or button should trigger a subtle lift—increasing shadow spread and slightly shifting the background color toward the primary green.
- **Overlays:** Modals and navigation menus use a backdrop blur (12px) with a semi-transparent surface to maintain context of the background while focusing the user's attention.

## Shapes

The design uses **Soft (0.25rem)** roundedness as the baseline. 

This decision balances the "sharpness" of academic precision with the "warmth" of an educator. Buttons and input fields use the standard `rounded` (4px), while featured project cards or image containers may scale up to `rounded-lg` (8px) to create a more inviting visual container. Pill-shaped elements are reserved exclusively for status tags and chips to distinguish them from functional buttons.

## Components

### Buttons
- **Primary:** Filled with the Secondary Indigo (#403186). On hover, transitions to the Primary Green (#96D0A7). Text is always white.
- **Secondary:** Outlined with a 1.5px stroke of the primary green. High-contrast and clean.

### Cards
Portfolio cards feature a "Minimalist Container" style. No heavy shadows; instead, use a subtle border and a white-to-light-gray gradient background. Titles are set in Hanken Grotesk Bold.

### Chips & Tags
Used for displaying skills (e.g., "Psychometrics", "AI in Education"). These use the Label font (JetBrains Mono) and have a subtle green background with 10% opacity and deep green text.

### Input Fields
Used in contact forms or search bars. Use a light gray background with a bottom-only border that transforms into a Primary Green underline when focused.

### Data Visuals
Since the focus is on measurement-evaluation, any charts or graphs should use a monochromatic green scale with Secondary Indigo for high-priority data points.