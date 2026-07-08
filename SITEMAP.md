# Sinergy Gearing - Global Sitemap Implementation

## Overview

Comprehensive multi-page website structure implemented with React Router, supporting global navigation with dropdown menus, responsive mobile experience, and fully-linked footer.

---

## Site Structure

### Header (Sticky Navigation)

**Location**: `src/components/Navbar.tsx`

**Desktop Navigation**:

```
Logo | Products ▾ | Applications ▾ | Service | About | News | Locations | [Language] [Contact Button]
```

**Product Dropdown** (submenu):

- Hardened-Tooth Gearboxes → `/products/hardened-tooth`
- Helical Series → `/products/helical`
- Cylindrical Gearboxes → `/products/cylindrical`
- Bevel Gearboxes → `/products/bevel`

**Applications Dropdown** (submenu):

- Cement Industry → `/applications/cement`
- Metallurgical Plants → `/applications/metallurgy`
- Marine & Offshore → `/applications/marine`
- Rubber & Plastics → `/applications/rubber`

**Mobile Experience**:

- Hamburger menu icon
- All navigation items accessible via collapsible menu
- Language selector and Contact CTA maintained

**Design System Applied**:

- Navy `#0B2545` text and hover states
- Orange `#E8630A` accents and CTA buttons
- Light gray `#F7F8FA` backgrounds for secondary elements
- White `#FFFFFF` background with subtle shadows

---

## Pages (Route Structure)

### 1. Homepage

**Route**: `/`  
**File**: `src/pages/HomePage.tsx`  
**Sections** (in order):

1. Hero Banner
2. Trust Bar (TODO: Create TrustBar component)
3. Product Categories (TODO: Create ProductCategories component)
4. Applications / Industries
5. Why Sinergy (Competitive Positioning)
6. Meet the Team (TODO: Create TeamSection component)
7. Latest News (TODO: Create NewsPreview component)
8. Locations with Map
9. CTA Banner

---

### 2. Products Pages

**Main Route**: `/products`  
**File**: `src/pages/ProductsPage.tsx`

**Overview** (`/products`):

- Grid of all 4 product categories
- Each card shows name, description, key specs, and preview
- Hoverable cards with orange border on hover

**Category Detail** (`/products/:category`):

- Detailed product information
- Technical specifications grid
- TODO placeholders for:
  - CAD drawings
  - Case studies
  - Customer references
  - Customization options
- "Request Technical Specifications" CTA button

**Categories Implemented**:

- `/products/hardened-tooth` - Hardened-Tooth Gearboxes
- `/products/helical` - Helical Series
- `/products/cylindrical` - Cylindrical Gearboxes
- `/products/bevel` - Bevel Gearboxes

---

### 3. Applications Pages

**Main Route**: `/applications`  
**File**: `src/pages/ApplicationsPage.tsx`

**Overview** (`/applications`):

- Grid of all 4 industry applications
- Each card shows industry, description, applications list
- Hoverable cards with orange border on hover

**Industry Detail** (`/applications/:industry`):

- Industry-specific content
- Primary applications grid
- Technical specifications
- TODO placeholders for:
  - Case studies
  - Customer references
  - Installation photos
  - Performance data
- "Get Industry-Specific Quote" CTA button

**Industries Implemented**:

- `/applications/cement` - Cement Industry
- `/applications/metallurgy` - Metallurgical Plants
- `/applications/marine` - Marine & Offshore
- `/applications/rubber` - Rubber & Plastics

---

### 4. Service Page

**Route**: `/service`  
**File**: `src/pages/ServicePage.tsx`

**Content**:

- Hero section with tagline
- 4 service cards:
  1. Engineering Consultation (4-hour response time, custom ratios, load analysis)
  2. Installation & Commissioning (on-site technician, alignment, testing)
  3. Preventive Maintenance (oil analysis, bearing monitoring, thermal imaging)
  4. 24/7 Support (emergency hotline, remote diagnostics, rapid parts delivery)
- CTA: "Schedule Consultation"

**Design**:

- Services displayed in 2x2 grid on desktop, stacked on mobile
- Light gray `#F7F8FA` cards with orange left border
- Navy icons with orange background

---

### 5. About Page

**Route**: `/about`  
**File**: `src/pages/AboutPage.tsx`

**Content**:

- Company Story section with TODO placeholders:
  - Founding story and growth milestones
  - Manufacturing capacity
  - Export markets
  - Competitive advantages vs European manufacturers
- Key Statistics Grid:
  - Years in Business (TODO: Add value)
  - Employees (TODO: Add value)
  - Global Installations (500+)
  - Certifications (10+)
- Certifications & Compliance Grid:
  - AGMA 12 Rating
  - DIN 3990
  - DNV-GL
  - ABS
  - ISO 9001:2015
  - ISO 45001:2018
- CTA: "Contact Our Team"

**Design**:

- Hero header with company overview
- Light gray background story section
- Statistics displayed in 4-column grid
- Certifications in 3-column grid with green left border

---

### 6. News/Blog Pages

**Main Route**: `/news`  
**File**: `src/pages/NewsPage.tsx`

**List View** (`/news`):

- 6 article cards in 3-column grid (desktop)
- Each card displays:
  - Hero image placeholder
  - Category badge (Case Studies/News/Certifications/Company Updates)
  - Publication date
  - Title
  - Excerpt
  - "Read More" link with arrow icon
- Cards link to individual article pages

**Individual Article** (`/news/:slug`)  
**File**: `src/pages/ArticlePage.tsx`

**Content**:

- Article hero image (TODO placeholder)
- Category badge and metadata (date, author)
- Article title
- Full article content (TODO placeholders for each article)
- Share button
- CTA section: "Get in Touch"

**Sample Articles** (pre-populated):

- `cement-mill-upgrade` - Anhui Cement Mill Case Study
- `metallurgy-innovation` - Shandong Partnership Announcement
- `marine-certification` - DNV-GL Certification Achievement
- `engineering-support` - 24/7 Support Center Launch
- `rubber-industry-solution` - Jiangsu Rubber Processing Case Study
- `marine-expansion` - Singapore Marine Supply Agreement

---

### 7. Locations Page

**Route**: `/locations`  
**File**: `src/pages/LocationsPage.tsx`

**Content**:

- Interactive world map (TODO: embed Google Maps or similar)
- 3 office location cards:
  1. Headquarters (Nanjing, China)
     - Address: Qinyin Avenue 168, Lishui Development Zone
     - Phone: +86-025-56201155
     - Email: adamzbj@126.com
     - Hours: Mon-Fri, 8 AM - 6 PM CST
     - Fax: TODO
  2. Europe Regional Office (TODO: Add all details)
  3. Southeast Asia Regional Office (Singapore - TODO: Add most details)

**Card Features**:

- Location name and country
- Address with MapPin icon
- Clickable phone number with tel: link
- Clickable email with mailto: link
- Office hours and timezone
- "Get Directions" button

**CTA Section**:

- "Need Immediate Assistance?"
- "Call Now" button (links to tel: +86-025-56201155)
- "WhatsApp" button (links to WhatsApp)

---

### 8. Contact Page

**Route**: `/contact`  
**File**: `src/pages/ContactPage.tsx`

**Sidebar Information** (left column):

- Headquarters location
- Phone with clickable link
- Email with clickable link
- WhatsApp and WeChat links (WeChat ID TODO)

**Contact Form** (right column):

- Form fields:
  - Full Name \*
  - Company \*
  - Email \*
  - Phone \*
  - Industry (dropdown: Cement/Metallurgy/Marine/Rubber/Other)
  - Message \*
- Submit button: "Send Message"
- Success message: Green banner with checkmark (displays on submit)
- Expected response: "4 business hours"

**Design**:

- 2-column layout on desktop
- Single column on mobile
- Light gray background for form
- Orange focus states on inputs
- Green success badge (matching badge system)

---

## Footer (All Pages)

**Location**: `src/components/Footer.tsx`

**Structure** (5 columns):

1. **Brand & Description** (col span 4)
   - Sinergy logo
   - Company description
   - AGMA 12 and DIN 3990 badges

2. **Products** (col span 2)
   - Hardened-Tooth
   - Helical Series
   - Cylindrical
   - Bevel Gearboxes

3. **Applications** (col span 2)
   - Cement
   - Metallurgy
   - Marine
   - Rubber & Plastics

4. **Company** (col span 2)
   - About Us
   - Support & Service
   - News & Updates
   - Contact

5. **Contact Info** (col span 2)
   - Address with MapPin icon
   - Phone with Phone icon and tel: link
   - Email with Mail icon and mailto: link

**Bottom Section**:

- Social Icons (LinkedIn, Facebook, WeChat TODO, YouTube TODO)
- Legal Links (Privacy Policy, Terms of Service, Cookie Settings)
- Copyright notice with current year

**Design System**:

- Navy `#0B2545` background
- Orange `#E8630A` icons and accent colors
- Gray text `#4A5568`
- All links are React Router Links for client-side navigation
- Hover states with orange accent

---

## Layout Component

**File**: `src/components/Layout.tsx`

**Purpose**: Wraps all pages with persistent header and footer

**Structure**:

```
<Layout>
  <Navbar /> (sticky)
  <main>
    {/* Page content */}
  </main>
  <Footer />
</Layout>
```

---

## Updated Components

1. **Navbar.tsx** - Full routing support with React Router, dropdown menus, mobile menu
2. **Footer.tsx** - React Router Links for all navigation, social icons, reorganized columns
3. **Layout.tsx** - NEW wrapper component for header/footer persistence
4. **App.tsx** - Completely refactored with React Router and route definitions

---

## All Routes Summary

| Path                      | Component        | Purpose                    |
| ------------------------- | ---------------- | -------------------------- |
| `/`                       | HomePage         | Homepage with all sections |
| `/products`               | ProductsPage     | Products overview grid     |
| `/products/:category`     | ProductsPage     | Category detail view       |
| `/applications`           | ApplicationsPage | Industries overview grid   |
| `/applications/:industry` | ApplicationsPage | Industry detail view       |
| `/service`                | ServicePage      | Lifecycle support services |
| `/about`                  | AboutPage        | Company history and team   |
| `/news`                   | NewsPage         | News/blog article listing  |
| `/news/:slug`             | ArticlePage      | Individual article view    |
| `/locations`              | LocationsPage    | Office locations and map   |
| `/contact`                | ContactPage      | Contact form and info      |

---

## TODO Items for Completion

### Homepage Sections (Missing Components):

- [ ] TrustBar component - Certifications/logos/statistics strip
- [ ] ProductCategories component - Visual grid on homepage
- [ ] TeamSection component - Manager spotlight section
- [ ] NewsPreview component - Latest 3-4 articles preview

### Content & Data:

- [ ] Add company founding year, employee count, factory size to About page
- [ ] Populate article content for all 6 news articles
- [ ] Add case study photos and verified results
- [ ] Provide customer testimonials
- [ ] Add European office location details
- [ ] Add WeChat ID to Contact page

### Map Integration:

- [ ] Embed interactive world map on Homepage
- [ ] Embed detailed map on Locations page

### Images:

- [ ] Replace TODO image placeholders with real photos
- [ ] Add article hero images
- [ ] Add product/installation photos to case studies

### Legal/Social:

- [ ] Implement actual Privacy Policy page
- [ ] Implement actual Terms of Service page
- [ ] Link real LinkedIn company page
- [ ] Link real Facebook page
- [ ] Link WeChat official account
- [ ] Link YouTube channel (if applicable)

### Form Integration:

- [ ] Connect contact form to backend email service
- [ ] Implement form validation
- [ ] Add success/error notification handling

### Testing:

- [ ] Test responsive design at all breakpoints
- [ ] Test all navigation links
- [ ] Test form submission
- [ ] Verify color contrast accessibility
- [ ] Test on mobile devices

---

## Implementation Notes

### Design System Consistency

- All pages maintain navy `#0B2545` for headings and primary elements
- Orange `#E8630A` used exclusively for CTAs and hover states
- Gray `#4A5568` for body text and secondary information
- Light gray `#F7F8FA` for subtle backgrounds and secondary cards
- All borders, shadows, and spacing follow established patterns

### Responsive Design

- All pages fully responsive at breakpoints: 480px (mobile), 768px (tablet), 1024px (desktop), 1920px (ultra-wide)
- Mobile menu collapses navigation into hamburger menu
- Grid layouts adapt: 1 column (mobile) → 2-3 columns (tablet) → 3-4 columns (desktop)

### Navigation

- React Router for client-side routing (no full page reloads)
- Header dropdowns for Products and Applications
- Mobile-friendly collapsible menu
- All footer links are React Router Links
- External links (phone, email) use appropriate protocols (tel:, mailto:, WhatsApp)

### Color Application

- Hover states consistently use orange `#E8630A`
- Success badges use green `#1B7A43`
- Input focus states use orange border
- Card hover effects use orange border or shadow

---

## Dependencies Added

- `react-router-dom` v6+ - Multi-page routing support

## Files Created

- `src/pages/HomePage.tsx`
- `src/pages/ProductsPage.tsx`
- `src/pages/ApplicationsPage.tsx`
- `src/pages/ServicePage.tsx`
- `src/pages/AboutPage.tsx`
- `src/pages/NewsPage.tsx`
- `src/pages/ArticlePage.tsx`
- `src/pages/LocationsPage.tsx`
- `src/pages/ContactPage.tsx`
- `src/components/Layout.tsx`
- `src/pages/` (directory)

## Files Modified

- `src/App.tsx` - Complete refactor with React Router setup
- `src/components/Navbar.tsx` - Added React Router links and dropdown menus
- `src/components/Footer.tsx` - Added React Router links and social icons
