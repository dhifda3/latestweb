# ASFAR TRAVEL Website - Sitemap & Structure

## Site Map

```
/ (Home)
├── /hajj-umrah (Hajj & Umrah Services)
├── /voyages-packages (Travel & Packages)
├── /billetterie-services (Ticketing & Services)
├── /a-propos (About Us)
└── /contact (Contact & Agencies)
```

## Component Hierarchy

### Layout Components
- **Header**: Sticky navigation with logo, menu, WhatsApp/Call buttons
- **Footer**: Contact info, social links, quick links, certifications
- **PageWrapper**: Main container with consistent spacing

### Home Page Components
- **HeroSection**: Full-width hero with background image, headline, CTAs
- **ServiceCards**: Quick access cards (Hajj & Umrah, Voyages, Billetterie)
- **CurrentOffers**: Highlighted packages section (Umrah December, Hajj 2026)
- **Testimonials**: Customer testimonials carousel/cards
- **TrustBadges**: IATA accreditation, certifications display
- **SocialProof**: Instagram/Facebook feed grid
- **Features**: Key benefits section (Experience since 2014, Multiple locations, etc.)

### Inner Pages Components
- **PackageCard**: Reusable package/tour card with image, title, price, CTA
- **FAQSection**: Accordion-style FAQ component
- **ServiceDetail**: Service explanation with icons and descriptions
- **ContactForm**: Multi-field contact form with validation
- **AgencyCard**: Location card with map, hours, contact info
- **WhatsAppButton**: Floating sticky WhatsApp CTA button

## Layout Sections (All Pages)

### Header
- Logo (left)
- Navigation menu (center/desktop, hamburger/mobile)
- WhatsApp & Call buttons (right)
- Sticky on scroll

### Footer
- 4-column layout (desktop):
  - Company info & mission
  - Quick links
  - Services list
  - Contact & Social media
- Single column (mobile)

## Design System

### Colors
- Primary Blue: #1E40AF (trust, travel)
- Accent Gold: #D97706 (premium, spirituality)
- White: #FFFFFF
- Dark Gray: #1F2937 (text)
- Light Gray: #F3F4F6 (backgrounds)

### Typography
- Font Family: 'Inter' or 'Poppins' (clean sans-serif)
- Headings: Bold, 2rem - 3.5rem
- Body: Regular, 1rem - 1.125rem
- CTA Buttons: Bold, 1rem

### Spacing
- Section padding: py-12 md:py-20
- Container max-width: 1280px
- Grid gaps: gap-6 md:gap-8

### Responsive Breakpoints
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px
