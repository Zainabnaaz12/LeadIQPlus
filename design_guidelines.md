# LeadIQ+ Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from modern B2B SaaS dashboards with a focus on Linear's typography clarity, subtle glassmorphism effects, and professional data visualization. The design prioritizes efficiency while maintaining visual polish suitable for enterprise software.

## Core Design Elements

### A. Color Palette

**Light Mode:**
- Primary: 239 84% 67% (Indigo #4f46e5)
- Accent: 187 92% 44% (Cyan #06b6d4)
- Background: 0 0% 100% (White)
- Surface: 240 5% 96% (Light gray)
- Text Primary: 222 47% 11%
- Text Secondary: 215 16% 47%
- Border: 214 32% 91%

**Dark Mode:**
- Primary: 239 84% 67%
- Accent: 187 92% 44%
- Background: 222 47% 11%
- Surface: 217 33% 17%
- Text Primary: 210 40% 98%
- Text Secondary: 215 20% 65%
- Border: 217 33% 25%

**Chart Colors:**
- Success: 142 71% 45%
- Warning: 38 92% 50%
- Error: 0 72% 51%

### B. Typography

**Font Family:** Inter (primary), System UI stack fallback
```
Font Families:
- Headings: Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI'
- Body: Inter, system-ui, sans-serif
- Monospace: 'Fira Code', 'Courier New', monospace
```

**Type Scale:**
- Hero (h1): text-5xl font-bold (3rem / 48px)
- Page Title (h2): text-3xl font-semibold (1.875rem / 30px)
- Section (h3): text-xl font-semibold (1.25rem / 20px)
- Card Title: text-lg font-medium (1.125rem / 18px)
- Body: text-base (1rem / 16px)
- Small: text-sm (0.875rem / 14px)
- Tiny: text-xs (0.75rem / 12px)

### C. Layout System

**Spacing Scale:** Use Tailwind units of 2, 4, 6, 8, 12, 16, 20, 24
- Micro spacing: p-2, gap-2 (8px)
- Component spacing: p-4, gap-4 (16px)
- Section padding: p-8, py-12 (32px, 48px)
- Large sections: py-20, py-24 (80px, 96px)

**Grid System:**
- Dashboard: Two-column layout (60/40 split on desktop)
- Company Cards: grid-cols-1 md:grid-cols-2 gap-4
- Charts: Responsive grid with appropriate aspect ratios

**Container Widths:**
- Full dashboard: w-full
- Main content: max-w-7xl
- Modals/Panels: max-w-2xl

### D. Component Library

**Navigation:**
- TopNav: Fixed header with search bar, theme toggle, user avatar, brand logo
- Sidebar: Collapsible left panel (w-64 collapsed: w-16) with filters, upload, and actions

**Data Display:**
- **Leaderboard Carousel**: Horizontal scrolling top 5 cards with drag-to-scroll (Framer Motion)
- **Company Cards**: Glassmorphism cards with subtle backdrop blur, hover lift animation (translateY: -6px), shadow enhancement
- **Score Badges**: Rounded pills with color-coded backgrounds (score ranges: 80+: green, 60-79: blue, 40-59: yellow, <40: red)
- **Details Modal**: Slide-in panel from right (w-1/2 on desktop) with overlay, company profile, timeline, GitHub stats

**Charts & Visualization:**
- **Histogram**: Recharts bar chart for AI readiness distribution
- **Pie Chart**: Industry breakdown with interactive legend
- **Score Meters**: Circular progress indicators for AI readiness and strategic fit

**Forms & Controls:**
- **Filter Panel**: Multi-select dropdowns, range sliders (score 0-100), industry checkboxes
- **Search Bar**: Rounded input with icon, instant filter on type
- **Upload Zone**: Drag-and-drop CSV area with file icon and instructions
- **Action Buttons**: Primary (bg-primary), Secondary (outline), Ghost (text-only)

**Overlays:**
- **Confirmation Dialogs**: Centered modal with backdrop blur
- **Tooltips**: Small popover on hover for score explanations
- **Loading States**: Skeleton loaders matching card shapes

### E. Visual Effects

**Glassmorphism:**
- Cards: backdrop-blur-lg bg-white/80 dark:bg-gray-900/80
- Panels: backdrop-blur-md with border border-white/20
- Sidebar: Semi-transparent with subtle border

**Shadows:**
- Default: shadow-md
- Hover: shadow-xl
- Active: shadow-2xl
- Dark mode: Enhanced glow using box-shadow with primary color

**Animations (Framer Motion):**
- Page Transitions: Fade + slide (duration: 0.3s)
- Card Entry: Stagger children with fadeIn + translateY
- Hover States: Scale 1.02, translateY -6px
- Score Counters: Count-up animation (react-countup)
- Modal: slideInRight with overlay fade
- Carousel: Horizontal drag with snap behavior
- Loading: Pulse skeleton with shimmer effect

**Micro-interactions:**
- Button hover: scale(1.05) + subtle shadow increase
- Toggle switch: Smooth slide transition
- Checkbox: Bounce animation on check
- Filter chips: Slide-in on add, slide-out on remove

## Layout Specifications

### Landing Page
**Sections:**
1. **Hero**: Full viewport height with gradient background (primary to accent), centered CTA "Start Prioritizing Leads", feature highlights
2. **Value Props**: 3-column grid showcasing AI scoring, strategic insights, export capabilities
3. **How It Works**: Step-by-step visual flow (Upload → Score → Prioritize → Export)
4. **CTA Section**: Prominent "Get Started" button leading to dashboard

### Dashboard Layout
**Structure:**
- **TopNav** (h-16): Logo left, search center, theme toggle + avatar right
- **Main Container**: Flex row with sidebar + content
- **Left Sidebar** (w-64): Sticky, vertical scroll, collapsible
- **Primary Column** (flex-1): Leaderboard carousel (h-48) + Company grid (vertical scroll)
- **Secondary Column** (w-96): Charts panel (sticky top) + filter summary + actions

**Scrolling Areas:**
- Horizontal: Leaderboard carousel (snap-x scroll-smooth)
- Vertical: Company grid (overflow-y-auto), Sidebar filters
- Charts panel: Fixed position on scroll

## Accessibility & Responsiveness

**Dark Mode:**
- Consistent implementation across all components including form inputs
- Toggle persists via localStorage
- Smooth transition using transition-colors duration-200

**Responsive Breakpoints:**
- Mobile (base): Single column, collapsed sidebar as drawer
- Tablet (md: 768px): Two-column where appropriate
- Desktop (lg: 1024px): Full layout with all panels visible
- Wide (xl: 1280px): Expanded charts and card grids

**Images:**
- Hero section: Abstract AI/data visualization gradient (no photography)
- Empty states: Illustrated SVG icons for no data
- Company logos: Placeholder avatars with initials when unavailable