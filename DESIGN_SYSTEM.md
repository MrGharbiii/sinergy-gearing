# Sinergy Design System Implementation Guide

## Overview

The Sinergy website now follows a comprehensive B2B industrial design system focused on credibility, clarity, and international competitive positioning.

---

## Color Palette (Applied)

### Primary Colors

- **Navy Blue `#0B2545`**: Headers, footers, navigation bar, primary text
  - Applied to: Navbar top bar, Footer background, Competitive Positioning headings, CaseStudies header
  - Usage: All H1-H4 headings, navigation elements, primary CTAs

- **Industrial Gray `#4A5568`**: Body text, secondary backgrounds, form labels
  - Applied to: Body paragraph text, secondary headings, label text
  - Usage: Paragraph text, description copy, secondary information

### Accent Color

- **Safety Orange `#E8630A`**: Action buttons, hover states, icons, highlights
  - Applied to: CTA buttons, hover states, icon colors, accent elements
  - Usage: **ONLY for actions and key highlights** - never as background blocks
  - Examples: "Request Quote" buttons, navigation hover states, icon colors, checkmarks, badges

### Neutral Backgrounds

- **Off-white `#F7F8FA`**: Section backgrounds, card backgrounds
  - Applied to: Section backgrounds, tooltip backgrounds, secondary cards
- **Pure White `#FFFFFF`**: Card backgrounds, content areas
  - Applied to: Main content cards, modal backgrounds

### Success/Certification Badge

- **Badge Green `#1B7A43`**: ISO/CE certification badges, verified checkmarks
  - Applied to: Case study "Result" sections, certification badges
  - Usage: **ONLY for certifications and success states**

---

## Typography System (Applied)

### Font Stack

- **Headings**: Barlow (bold, weight 700) - geometric sans-serif for engineering feel
  - H1: 36px (md: 48px, lg: 60px) - Extra bold
  - H2: 30px (md: 36px, lg: 48px) - Very bold
  - H3: 24px (md: 28px)
  - H4: 18px (md: 20px)

- **Body**: Inter (regular weight 400) - high readability
  - Min size: 16px on desktop
  - Line height: 1.6 (high readability for B2B)
  - Letter spacing: Normal, no decorative effects

- **Mono/Code**: JetBrains Mono (for technical specs, model numbers)
  - Used for: Model designations (SG-P1500), technical specs, contact info

### Styling Rules

- **No playful or rounded fonts** - this is industrial/technical
- **Headings are slightly condensed** with tight letter spacing (-0.01em)
- **Minimum 16px body text** for accessibility
- **High contrast** - always navy on white or gray on white

---

## Spacing & Layout (Implemented)

### Vertical Spacing

- **Sections**: Min 80px padding (py-20 md:py-28 lg:py-32)
  - Applied to: All section components (Navbar, Hero, Lookup, Series, Industries, Engineering, Capabilities, Competitive, Cases, Clients, Careers, Quote, Footer)
- **Between elements**: Consistent 16-24px gaps
  - Cards: 6-8px padding between elements
  - Sections: 80px minimum vertical gap

### Max Width & Responsive

- **Container max width**: 1280px (max-w-7xl)
  - All sections centered with `mx-auto`
- **Responsive breakpoints** (Tailwind defaults):
  - Desktop: 1024px+
  - Tablet: 768-1023px
  - Mobile: Below 768px (480px+ for larger phones)

- **Padding**:
  - Desktop: 32px side padding (px-8)
  - Tablet: 24px side padding (px-6)
  - Mobile: 16px side padding (px-4)

---

## Component Status

### ✓ Updated Components

1. **Navbar.tsx**
   - Top bar: Navy `#0B2545` with safety orange `#E8630A` badge
   - Links: Navy text with orange hover/active states
   - Language selector: Orange icons, proper contrast

2. **CompetitivePositioning.tsx**
   - Header: Navy headings on white
   - Competitors grid: White cards with orange accents on hover
   - Advantages box: Navy background with orange bullet points
   - Missing facts box: Light gray background with navy text

3. **CaseStudies.tsx**
   - Header: Navy text, orange badge
   - Case cards: White backgrounds with orange hover states
   - Result section: Green badge background `#1B7A43` (success indicator)
   - TODO box: Light gray with orange border

4. **Footer.tsx**
   - Background: Navy `#0B2545` (primary color)
   - Text: Slate gray on navy (high contrast)
   - Icons: Orange `#E8630A`
   - Links: White text with orange hover states

### 🟡 Needs Review/Updates

The following components were not modified in this pass but should follow the same color system when updated:

1. **HeroBanner.tsx**
   - Currently uses: Slate colors
   - Should use: Navy background for text overlays, orange CTAs, white for contrast

2. **DimensionLookupTool.tsx**
   - Currently uses: Slate colors
   - Should use: Orange for submit/action buttons, navy for headers

3. **SeriesShowcase.tsx**
   - Currently uses: Slate/orange
   - Review: Ensure orange is ONLY on CTAs, not backgrounds

4. **EngineeringStandards.tsx**
   - Currently uses: Slate colors
   - Should use: Proper navy/gray/orange hierarchy

5. **CompanyCapabilities.tsx**
   - Currently uses: Slate colors
   - Should use: Navy headers, proper accent highlights

6. **HeavyIndustrialDivisions.tsx**
   - Currently uses: Various colors
   - Should use: Consistent navy/gray/orange scheme

7. **GlobalClientsMap.tsx**
   - Color scheme: Verify alignment

8. **CareersSection.tsx**
   - Color scheme: Verify alignment

9. **QuoteConsultationSection.tsx**
   - Form buttons: Should be orange CTAs
   - Headers: Should be navy

10. **BrandLogo.tsx**
    - Verify logo colors match brand standards

---

## CSS Variables (Applied in src/index.css)

The following CSS custom properties are now defined and ready for use:

```css
--color-navy: #0b2545 --color-navy-light: #0f3558 --color-gray: #4a5568
  --color-gray-light: #718096 --color-orange: #e8630a
  --color-orange-hover: #d45a08 --color-neutral-bg: #f7f8fa
  --color-white: #ffffff --color-green-badge: #1b7a43;
```

### Pre-defined Button Classes

```css
.btn-primary      /* Orange background CTAs */
.btn-secondary    /* Navy background CTAs */
.btn-outline      /* Navy outline with hover fill */
.section-padding  /* Standard section vertical spacing */
.section-padding-sm /* Smaller section spacing */
.container-max    /* Max width container with proper padding */
```

---

## Imagery Guidelines (To Be Applied)

### Product Photography

- White or neutral `#F7F8FA` backgrounds for catalog consistency
- Real factory floor photos (no generic stock images)
- High contrast showing product scale and detail

### Hero Images

- Wide-format (16:9 or wider)
- High contrast showing industrial scale
- Actual factory machinery, gearbox units, or equipment in operation
- NOT decorative or abstract

### Examples in Current Code

- `gearbox_hero_banner_1782693173031.jpg` - Main hero image
- `spiral_bevel_gear_1782783425613.jpg` - Product specific
- `cement_kiln_gearbox_1782783444357.jpg` - Industry application
- `blue_multishaft_gearbox_1782786006597.jpg` - Product showcase

---

## Implementation Checklist for Remaining Components

### For Each Component Update:

- [ ] Replace all `text-slate-*` with `text-[#0B2545]` (navy) for headings
- [ ] Replace all `text-gray-*` with `text-[#4A5568]` for body text
- [ ] Replace all `bg-orange-*` with `bg-[#E8630A]` for action buttons
- [ ] Replace all `hover:text-orange-*` with `hover:text-[#E8630A]`
- [ ] Replace all `bg-slate-900` with `bg-[#0B2545]` for dark backgrounds
- [ ] Replace all `bg-slate-50` with `bg-[#F7F8FA]` for neutral backgrounds
- [ ] Ensure orange is **ONLY** used on:
  - Interactive buttons
  - Icon highlights
  - Hover states
  - Checkmarks
  - Certification badges (green `#1B7A43` for ISO/CE only)
- [ ] Verify section padding: min 80px vertical (py-20 md:py-28 lg:py-32)
- [ ] Check max-width: max-w-7xl with proper centering

---

## Color Application Rules (CRITICAL)

### DO:

✓ Use navy `#0B2545` for all primary text, headings, navigation
✓ Use gray `#4A5568` for body paragraphs and secondary information
✓ Use orange `#E8630A` for buttons, interactive elements, hover states
✓ Use white/light gray for backgrounds and cards
✓ Use green `#1B7A43` ONLY for ISO/CE badges and success states

### DON'T:

✗ Don't use orange as a background block color
✗ Don't use playful, rounded, or decorative fonts
✗ Don't use generic light blue, yellow, or purple
✗ Don't use orange for non-interactive elements
✗ Don't mix color schemes - stay consistent across sections

---

## Testing the Design System

After updating all components, verify:

1. **Color Contrast**: All text should be readable
   - Navy on white: ✓ High contrast
   - Gray on white: ✓ Good contrast
   - White on navy: ✓ High contrast

2. **Responsive Layout**: Check at breakpoints
   - 1920px (desktop)
   - 1024px (tablet)
   - 768px (mobile landscape)
   - 480px (mobile portrait)

3. **Typography**: Headings should be bold Barlow, body should be Inter
   - Verify no playful fonts are used
   - Confirm line heights for readability

4. **Spacing**: Sections should have min 80px vertical padding
   - Measure spacing between sections
   - Verify max-width 1280px alignment

5. **Imagery**: Check all photos follow guidelines
   - Real factory/product photos (not generic stock)
   - Proper contrast and professional appearance

---

## Next Steps

1. Review remaining components against this guide
2. Update each component's color classes systematically
3. Test at multiple breakpoints (1920px, 1024px, 768px, 480px)
4. Verify all interactive elements use orange accents appropriately
5. Ensure typography follows Barlow (headings) + Inter (body) standard

---

**Design System Status**: ✓ Core system applied to 4/14 components  
**Remaining**: 10 components need systematic color/style updates  
**Priority**: HeroBanner, QuoteConsultationSection, DimensionLookupTool

---
