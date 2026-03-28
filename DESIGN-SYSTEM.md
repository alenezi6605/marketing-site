# [Company Name] — Design System
## Marketing Site v1.0

Designer: Ghadeer
Status: Ready for Figma implementation

---

## Color Palette

### Primary Accent
| Token              | Hex       | Usage                                    |
|--------------------|-----------|------------------------------------------|
| accent             | `#C19B4D` | Primary buttons, links, highlights, icons |
| accent-dark        | `#A07E37` | Hover states, pressed states             |
| accent-tint        | `#F7F0E2` | Backgrounds, badges, icon backgrounds    |
| accent-tint-2      | `#F0E8D4` | Subtle fills, avatar backgrounds         |

**Rationale:** Refined Kuwait Gold. References the gold motif in Kuwaiti architecture, the dinar, traditional craftsmanship, and luxury goods. On a white base it reads immediately as premium without being gaudy. More refined than yellow-gold, more Kuwaiti than blue.

### Neutrals
| Token         | Hex       | Usage                            |
|---------------|-----------|----------------------------------|
| text          | `#0E0E0E` | Primary body text, headings      |
| text-muted    | `#6B6B6B` | Secondary text, descriptions     |
| text-light    | `#9A9A9A` | Tertiary, placeholders, legal    |
| border        | `#E8E4DE` | Card borders, dividers           |
| border-light  | `#F0EDE8` | Subtle separators                |
| surface       | `#FAFAF8` | Section backgrounds (off-white)  |
| surface-alt   | `#F5F3EE` | Tag backgrounds, sidebar         |
| white         | `#FFFFFF` | Cards, form fields, body base    |

### Semantic
| Token      | Hex       | Usage                 |
|------------|-----------|-----------------------|
| green      | `#2A9E6A` | Active status, success |
| green-bg   | `#EAF7F1` | Green badge backgrounds |
| amber      | `#E8A020` | Idle/warning status   |
| amber-bg   | `#FEF4E2` | Amber badge backgrounds |

---

## Typography

**Font Family:** Plus Jakarta Sans
**Weights used:** 400 (regular), 500 (medium), 600 (semibold), 700 (bold), 800 (extrabold)
**Fallback:** -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif

### Type Scale

| Style              | Size  | Weight | Line Height | Letter Spacing | Usage                   |
|--------------------|-------|--------|-------------|----------------|-------------------------|
| Display Hero       | 80px  | 800    | 1.1         | -0.035em       | Hero headline (desktop) |
| Display Large      | 64px  | 800    | 1.1         | -0.03em        | Hero headline (tablet)  |
| Heading 1          | 40px  | 800    | 1.2         | -0.02em        | Section titles          |
| Heading 2          | 30px  | 800    | 1.2         | -0.02em        | Sub-section headings    |
| Heading 3          | 22px  | 700    | 1.3         | -0.015em       | Card titles             |
| Heading 4          | 17px  | 700    | 1.4         | -0.01em        | Offering titles         |
| Body Large         | 19px  | 400    | 1.7         | 0              | Hero subtitle           |
| Body               | 16px  | 400    | 1.65        | 0              | Section subtitles       |
| Body Small         | 14px  | 400    | 1.65        | 0              | Card descriptions       |
| Caption            | 13px  | 500    | 1.5         | 0              | Labels, captions        |
| Label              | 12px  | 700    | 1           | 0.1em          | Section labels (CAPS)   |
| Label Small        | 11px  | 700    | 1           | 0.1em          | Footer labels (CAPS)    |
| Micro              | 10px  | 500    | 1.4         | 0.02em         | Tags, mini labels       |

---

## Spacing

Base unit: 4px

| Token  | Value  | Common usage                       |
|--------|--------|------------------------------------|
| 1      | 4px    | Micro gaps                         |
| 2      | 8px    | Icon padding, tight gaps           |
| 3      | 12px   | Form field gaps                    |
| 4      | 16px   | Grid gaps, card padding            |
| 5      | 20px   | Section padding (mobile)           |
| 6      | 24px   | Card padding, container padding    |
| 8      | 32px   | Section sub-spacing                |
| 10     | 40px   | Large gaps                         |
| 12     | 48px   | Section bottom padding             |
| 16     | 64px   | Section separators                 |
| 20     | 80px   | Large section margins              |
| 24     | 96px   | Section vertical padding (desktop) |
| 32     | 128px  | Hero generous spacing              |

---

## Border Radius

| Token | Value  | Usage                              |
|-------|--------|------------------------------------|
| sm    | 4px    | Tags, micro elements               |
| md    | 8px    | Sidebar nav items                  |
| lg    | 12px   | Form inputs, agent rows, small cards |
| xl    | 16px   | Cards, main components             |
| 2xl   | 24px   | Demo form, large modals            |
| full  | 9999px | Buttons, badges, pills             |

---

## Shadows

| Token  | Value                                                        | Usage                |
|--------|--------------------------------------------------------------|----------------------|
| sm     | `0 1px 3px rgba(0,0,0,.06), 0 1px 2px rgba(0,0,0,.04)`     | Nav scrolled, small lifts |
| md     | `0 4px 16px rgba(0,0,0,.07), 0 1px 4px rgba(0,0,0,.05)`    | Card hover states    |
| lg     | `0 12px 40px rgba(0,0,0,.10), 0 4px 12px rgba(0,0,0,.06)`  | Floating elements    |
| xl     | `0 24px 64px rgba(0,0,0,.12), 0 8px 24px rgba(0,0,0,.08)`  | Platform preview     |

---

## Components

### Buttons
- Primary: Gold fill, white text, full-radius, hover lifts + shadow
- Ghost: Transparent, border, hover fills surface
- Sizes: sm (10/18px padding), lg (15/28px padding)
- Full-width variant: 100% width, lg border-radius (not full)

### Cards
- Base: White background, `--color-border` border, `--radius-xl` radius
- Hover: Accent-tinted border, `--shadow-md`, translateY(-2px)
- Featured (offering): Accent fill, white text

### Tags/Badges
- Surface background, border, full-radius
- Font: 11px, 500 weight, text-muted color

### Form Fields
- Input: White bg, `--color-border` border, `--radius-lg`
- Focus: Accent border + 3px accent ring (12% opacity)
- Label: 13px, 600 weight, text color

### Section Labels
- 12px, 700, uppercase, letter-spacing 0.1em, accent color
- Always preceded by a 20px accent horizontal rule

---

## Grid / Layout

**Container max-width:** 1200px
**Container padding:** 24px (16px mobile)
**Nav height:** 68px

### Desktop Grids
- Offerings: 3-column
- Verticals: 3-column
- Team: 4-column (CTO spans 2)
- Footer links: 3-column

### Breakpoints
- Desktop: > 900px
- Tablet: 600px – 900px
- Mobile: < 600px

---

## Page Sections

1. **Nav** — Fixed, blur backdrop, scrolled border state
2. **Hero** — Grid bg, badge, large display type, platform mockup
3. **What We Do** — 3-col offering cards
4. **How It Works** — Vertical step timeline
5. **Who It's For** — 3-col vertical cards
6. **Why Us** — 2-col: copy left, differentiators right
7. **Team** — 4-col team cards
8. **Book a Demo** — 2-col: pitch left, form right
9. **Footer** — Brand + 3-col links + legal

---

## Figma Setup Guide

To implement in Figma:

1. Create new file: "[Company Name] Marketing Site"
2. Set up Styles:
   - Color styles: all tokens above
   - Text styles: all type scale entries
   - Effect styles: shadow sm/md/lg/xl
3. Create Components:
   - Button/Primary (default + hover variant)
   - Button/Ghost (default + hover variant)
   - Card/Offering (default + featured variant)
   - Card/Vertical
   - Card/Team (default + CTO variant)
   - Tag
   - Section Label
   - Nav (default + scrolled variant)
   - Form Field (default + focus + error variant)
4. Build Pages:
   - Page 1: Cover / Design System
   - Page 2: Desktop (1440px frames per section)
   - Page 3: Mobile (390px frames)
   - Page 4: Components

**Team Profile Images:**
https://res.cloudinary.com/ddqoe0auo/image/upload/team-profiles/[name].png
Names: jumma, fahad, reem, ghadeer, sultan, mubarak, khaled, lulwa
