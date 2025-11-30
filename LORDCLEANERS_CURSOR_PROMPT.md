# LORDCLEANERS Landing Page - Cursor Build Prompt

## Project Overview
Create a modern, Gen-Z styled landing page for LORDCLEANERS - a cleaning service agency founded by Gen-Z entrepreneurs. The site should feel clean, minimal, playful, and stand out from traditional cleaning company websites.

## Tech Stack
- **Framework**: Next.js 14+ (App Router)
- **Styling**: Tailwind CSS
- **Icons**: lucide-react
- **TypeScript**: Yes
- **Deployment**: Vercel (later)

## Brand Identity

### Company Name
LORDCLEANERS (all caps, one word)

### Color Palette
```
Primary Blue: #3E63DD (royal blue - main brand color)
Secondary Light Blue: #F2F5FF (very light cool blue for backgrounds)
Accent Gold: #F4C430 (used sparingly for crown motif)
Electric Cyan: #00D9FF (for CTA buttons and accents)
Neutral Dark: #1E1E1E (headings)
Neutral Gray: #6B6B6B (body text)
Neutral Light: #EDEDED (borders/backgrounds)
```

### Typography
- **Headlines**: Inter ExtraBold (font-extrabold in Tailwind)
- **Body**: Inter Regular
- **Buttons**: Rounded (rounded-full in Tailwind)

### Design Principles
- Clean and minimal (lots of white space)
- Playful Gen-Z touches without being unprofessional
- Soft gradients and micro-animations
- Think: Airbnb simplicity + Duolingo playfulness (toned down)
- Mobile-first, fully responsive

## Page Structure

### 1. Navigation Bar (Fixed)
- Logo: Sparkles icon + "LORDCLEANERS" text
- Desktop menu: Services | How It Works | About | FAQ
- CTA button: "Book Now" (primary blue, rounded-full)
- Mobile: Hamburger menu
- Styling: Fixed top, white background with backdrop-blur, subtle border-bottom

### 2. Hero Section
**Background**: Gradient from light blue to white (bg-gradient-to-br from-[#F2F5FF] via-white to-[#F2F5FF])

**Left Column**:
- Availability badge: Green pulse dot + "Available in Your Area"
- Main headline (5xl/6xl font):
  ```
  Your space,
  spotless.
  Zero stress.
  ```
  (Make "spotless." in primary blue #3E63DD)
- Subheadline (xl): "Modern cleaning done right. Book online in 60 seconds, sit back, and let us handle the rest."
- Trust badges row (icons + text):
  - Shield icon: "Fully Insured"
  - CheckCircle icon: "Satisfaction Guaranteed"
  - Star icon: "4.9/5 Rating" (gold star)
- CTA buttons:
  - Primary: "Book a Cleaning" (blue, with arrow icon, shadow-lg)
  - Secondary: "Get Free Quote" (white with border)
- Fine print: "Starting at $89 • No hidden fees • Cancel anytime"

**Right Column**:
- Placeholder for hero image (gradient blue box with centered Sparkles icon for now)
- Floating stats card (absolute positioned, bottom-left):
  - Green checkmark icon
  - "500+" (bold, large)
  - "Happy Homes" (smaller text)

### 3. Services Section
**Background**: White

**Header**:
- "What We Clean" (4xl, extrabold, centered)
- "Pick what works for you. We'll handle the rest." (xl, gray-600, centered)

**Service Cards Grid** (3 columns on desktop, responsive):
Each card should have:
- Emoji icon (large, 4xl)
- Service title (xl, bold)
- Description (gray-600)
- Price (blue, bold)
- Hover effect: bg-gray-50 → bg-[#F2F5FF], add blue border

Services to include:
1. "Standard Cleaning" - "Regular upkeep for busy people" - "from $89" - ✨
2. "Deep Cleaning" - "When your space needs extra love" - "from $149" - 🧹
3. "Move-In/Out" - "Fresh start or perfect exit" - "from $199" - 📦
4. "Airbnb Turnover" - "Fast, spotless turnarounds" - "from $79" - 🏠
5. "Office Cleaning" - "Professional spaces, elevated" - "Custom" - 💼
6. "Custom Service" - "Tell us what you need" - "Custom" - ⚡

**Bottom CTA**: "View Full Pricing" button (black bg)

### 4. How It Works Section
**Background**: Gradient from white to light blue (bg-gradient-to-b from-white to-[#F2F5FF])

**Header**:
- "Dead Simple Process" (4xl, extrabold, centered)
- "Three steps to a cleaner home" (xl, gray-600, centered)

**Steps Grid** (3 columns):
1. Number circle (blue bg, white text): "1"
   - "Book Online"
   - "Pick your date, time, and services in 60 seconds"
2. Number circle: "2"
   - "We Clean"
   - "Professional team shows up and gets to work"
3. Number circle: "3"
   - "Enjoy"
   - "Come home to a spotless space. That's it."

### 5. Why Choose Us Section
**Background**: White

**Header**:
- "Why LORDCLEANERS?" (4xl, extrabold, centered)
- "We're not your typical cleaning company" (xl, gray-600, centered)

**Features Grid** (4 columns):
Each feature has:
- Icon in light blue box (Clock, Shield, Sparkles, CheckCircle2)
- Title (lg, bold)
- Description (sm, gray-600)

Features:
1. Clock: "Fast & Flexible" - "Book online 24/7. Reschedule with a tap."
2. Shield: "Trust Built-In" - "Background checks, insurance, guarantees."
3. Sparkles: "Detail-Obsessed" - "Young team that actually cares about quality."
4. CheckCircle2: "No BS Pricing" - "What you see is what you pay. Always."

### 6. Social Proof Section
**Background**: Gray-50

**Header**:
- "Don't Just Take Our Word" (3xl, extrabold, centered)
- 5 gold stars + "4.9/5 from 200+ reviews"

**Reviews Grid** (3 columns):
White cards with:
- 5 gold stars
- Review text in quotes
- Name with dash (— Sarah M.)

Sample reviews:
1. Sarah M.: "Easiest booking ever. Team was professional and my apartment looks brand new!"
2. Marcus L.: "Finally, a cleaning service that doesn't feel sketchy. Love the online booking."
3. Priya K.: "They actually showed up on time and did an amazing job. 10/10 would recommend."

### 7. Final CTA Section
**Background**: Blue gradient (bg-gradient-to-br from-[#3E63DD] to-[#6B8EF7])

**Content** (centered, white text):
- "Ready for a cleaner home?" (4xl/5xl, extrabold)
- "Book in 60 seconds. Cancel anytime. Zero hassle." (xl)
- Two buttons:
  - Primary: "Book Now" (white bg, blue text)
  - Secondary: "Get Free Quote" (transparent, white border)

### 8. Footer
**Background**: Gray-900, white text

**4 Column Grid**:
1. Logo + tagline: "Modern cleaning for modern people."
2. Services links
3. Company links (About, Careers, FAQ, Contact)
4. Contact info (email, phone)

**Bottom**: Copyright text centered

## Important Implementation Notes

### Responsiveness
- Mobile-first design
- Hero section: Stack columns on mobile
- Service cards: 1 column on mobile, 2 on tablet, 3 on desktop
- Navigation: Hamburger menu on mobile (you can implement later, just hide desktop menu for now)

### Interactions & Animations
- Smooth hover transitions on all buttons and cards
- Pulse animation on availability badge dot
- Arrow icon on primary CTA should translate-x on hover
- Service cards should scale slightly on hover (optional)

### Icons from lucide-react
Import these: `Sparkles, Shield, CheckCircle2, Star, Clock, ArrowRight`

### Spacing & Layout
- Use max-w-7xl for main content containers
- Generous padding: py-20 for sections
- Use px-4 sm:px-6 lg:px-8 for horizontal padding

### Buttons
- Primary CTA: Blue background, white text, rounded-full, bold, shadow-lg
- Secondary: White/transparent with border-2
- All buttons should have hover states and transition effects

### Typography Scale
- Hero headline: text-5xl lg:text-6xl
- Section headers: text-4xl
- Subheadlines: text-xl
- Body: text-base or text-sm
- All headings: font-extrabold or font-bold

## File Structure to Create

```
app/
├── page.tsx          (Main landing page - start here)
├── layout.tsx        (Root layout with Inter font)
├── globals.css       (Tailwind imports)
└── favicon.ico       (placeholder)

tailwind.config.ts    (Configure colors)
package.json          (Dependencies)
```

## Dependencies to Install

```bash
npm install lucide-react
```

## Step-by-Step Build Instructions

1. **Initialize Next.js project** with TypeScript and Tailwind
2. **Configure Tailwind** with custom colors in tailwind.config.ts
3. **Set up Inter font** in layout.tsx from next/font/google
4. **Build the landing page** in app/page.tsx starting from top to bottom:
   - Navigation
   - Hero section
   - Services section
   - How It Works section
   - Why Choose Us section
   - Social Proof section
   - Final CTA section
   - Footer

5. **Test responsiveness** at mobile, tablet, desktop breakpoints

## Design Reference
The overall aesthetic should feel like:
- Airbnb (clean, trustworthy, modern)
- Stripe (minimal, professional, good use of white space)
- Linear (smooth animations, good typography)
- But with Gen-Z touches: emojis, casual copy, bright accents

## Placeholder Content Notes
- Hero image: Use a blue gradient box with centered Sparkles icon as placeholder
- All "Book Now" and "Get Free Quote" buttons can be non-functional for now (just button elements)
- Links in navigation can use href="#services" etc. for smooth scrolling

## Success Criteria
✅ Clean, modern design that stands out from typical cleaning websites
✅ Fully responsive (mobile, tablet, desktop)
✅ All sections implemented with proper spacing
✅ Smooth hover effects and transitions
✅ Professional but approachable tone
✅ Ready for easy integration of Calendly booking later

---

I've already run create-next-app with TypeScript, Tailwind, ESLint, and App Router.
I've also installed lucide-react.

Start by building ONLY the Navigation and Hero sections first. 
Make them pixel-perfect before moving to other sections.

Show me the code for:
1. app/page.tsx (just nav + hero)
2. tailwind.config.ts (with custom colors)

Let's get those two perfect, then we'll add the remaining sections.

**Start building from the top down. Focus on getting the navigation and hero section pixel-perfect first, then move to the other sections.**

Let me know when you're ready to add the booking integration and quote form!

