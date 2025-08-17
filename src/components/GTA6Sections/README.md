# GTA6-Style Pantheon Website

This directory contains all the components for the GTA6-themed version of the Pantheon website, adapted from the inspiration folder to match Pantheon's technical festival branding.

## Components Overview

### Core Components
- **GTA6App.tsx** - Main application component integrating all sections
- **NavBar.tsx** - Navigation header with Pantheon logo
- **Hero.tsx** - Main hero section with masking animations
- **ComingSoon.tsx** - Event announcement with dates and location

### Content Sections
- **FirstVideo.tsx** - Intro video section
- **TechEvents.tsx** - Technical competitions and events (adapted from Jason section)
- **SecondVideo.tsx** - Workshops video section
- **Workshops.tsx** - Learning and innovation content (adapted from Lucia section)
- **PostCard.tsx** - Campus showcase interactive card
- **Final.tsx** - Final showcase video
- **Outro.tsx** - Closing section with event details

### Footer
- **GTA6Footer.tsx** - Comprehensive footer with GTA6 aesthetic, featuring:
  - Neon grid overlay
  - Animated gradient backgrounds
  - Purple/pink color scheme
  - Event details and registration CTAs
  - Social media links
  - Navigation menu

## Styling

The components use a custom CSS file (`src/styles/gta6.css`) that includes:
- GTA6-inspired color palette (purple, pink, orange gradients)
- Animated backgrounds and effects
- Responsive design patterns
- Hover animations and transitions

## Theme Adaptations

### From GTA6 to Pantheon
- **Jason → TechEvents**: Showcases technical competitions, coding challenges, robotics
- **Lucia → Workshops**: Highlights AI, ML, IoT workshops and learning opportunities
- **Game content → Festival content**: All text adapted to reflect Pantheon's educational focus
- **Color scheme**: Purple/pink gradients matching Pantheon branding
- **Typography**: Tech-focused, modern styling
- **Images**: Replaced with Pantheon event photos and campus imagery

## Usage

```tsx
import { GTA6App } from '@/components/GTA6Sections';

// Use in a page
export default function GTA6Page() {
  return <GTA6App />;
}
```

## Animation Features

- GSAP-powered scroll animations
- Parallax video effects
- Mask transitions
- Responsive breakpoints
- Interactive hover states

## Responsive Design

All components are fully responsive with:
- Mobile-first approach
- Tablet and desktop optimizations
- Touch-friendly interactions
- Performance-optimized animations

---

This implementation maintains the visual impact of the GTA6 design while completely adapting the content to showcase Pantheon's technical excellence and educational mission.
