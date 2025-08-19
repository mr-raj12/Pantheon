# Space Animation Component

A React component that recreates the creative black hole animation effect with particles, concentric discs, and flowing lines. This component is based on the original HTML/CSS/JS implementation found in `public/space/`.

## Features

- 🌌 **Animated Black Hole**: Mesmerizing spiral animation with particles
- 🎨 **Custom Styling**: Purple/cyan gradient effects with blur and glow
- 📱 **Responsive**: Adapts to container size and device pixel ratio
- ⚡ **Performance Optimized**: Uses requestAnimationFrame and canvas optimization
- 🎯 **TypeScript Ready**: Full TypeScript support with proper types

## Components

### 1. `SpaceAnimation`
The core component that renders the black hole animation.

```tsx
import SpaceAnimation from '@/components/SpaceAnimation';

function MyPage() {
  return (
    <div style={{ width: '100%', height: '100vh' }}>
      <SpaceAnimation />
    </div>
  );
}
```

### 2. `FullPageSpaceAnimation`
A complete full-page implementation with overlay content.

```tsx
import { FullPageSpaceAnimation } from '@/components/SpaceAnimation';

function HackQuestPage() {
  return <FullPageSpaceAnimation />;
}
```

### 3. `SpaceAnimationSection`
A section wrapper that includes the animation as background.

```tsx
import { SpaceAnimationSection } from '@/components/SpaceAnimation';

function MySection() {
  return (
    <SpaceAnimationSection>
      <h1>Your Content Here</h1>
      <p>This content will overlay the space animation</p>
    </SpaceAnimationSection>
  );
}
```

### 4. `SpaceAnimationCard`
A card component with space animation background.

```tsx
import { SpaceAnimationCard } from '@/components/SpaceAnimation';

function MyCards() {
  return (
    <SpaceAnimationCard
      title="Hackathon Event"
      description="Join us for an amazing coding experience"
      width="400px"
      height="300px"
    />
  );
}
```

## Animation Details

### Particles
- 100 animated particles flowing toward the center
- Random sizes, opacities, and velocities
- Particles respawn at the bottom when they reach the top

### Discs
- 50 concentric ellipses that spiral toward the center
- Exponential easing animation for realistic black hole effect
- Clipping mask ensures particles only appear within the hole

### Lines
- Radial lines from outer edge to center
- Pre-rendered on separate canvas for performance
- Creates the illusion of matter being pulled in

### Visual Effects
- Radial gradient masks for depth
- Animated color aura with glowing effect
- Scan line overlay for retro sci-fi aesthetic
- Mix-blend-mode for realistic light interaction

## Styling

The component uses inline styles and CSS-in-JS to avoid conflicts. Key visual elements:

- **Background**: Dark (#141414) space-like environment
- **Black Hole**: Radial gradient mask with purple accent (#a900ff)
- **Aura**: Animated cyan/orange gradient with blur effect
- **Particles**: White with random opacity
- **Discs**: Dark gray (#444) stroke outlines

## Performance Notes

- Uses `requestAnimationFrame` for smooth 60fps animation
- Canvas is scaled for high-DPI displays automatically
- Particles and discs are efficiently rendered in batches
- Resize handler recalculates all elements for responsiveness

## Integration Examples

### As Landing Page Background
```tsx
function LandingPage() {
  return (
    <div style={{ position: 'relative' }}>
      <SpaceAnimation />
      <div className="content-overlay">
        <h1>Welcome to the Future</h1>
      </div>
    </div>
  );
}
```

### As Section Background
```tsx
function AboutSection() {
  return (
    <SpaceAnimationSection>
      <div className="text-center text-white">
        <h2>About Our Hackathon</h2>
        <p>Dive deep into innovative technology...</p>
      </div>
    </SpaceAnimationSection>
  );
}
```

### Multiple Cards
```tsx
function EventCards() {
  const events = [
    { title: "Opening Ceremony", desc: "Kick off the event" },
    { title: "Coding Marathon", desc: "24 hours of pure coding" },
    { title: "Demo Day", desc: "Present your projects" }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {events.map((event, i) => (
        <SpaceAnimationCard
          key={i}
          title={event.title}
          description={event.desc}
        />
      ))}
    </div>
  );
}
```

## Dependencies

- React 18+
- TypeScript (optional but recommended)
- No external animation libraries required

## Browser Support

- Chrome/Edge: Full support
- Firefox: Full support
- Safari: Full support
- Mobile browsers: Optimized for touch devices

The component automatically adapts to device capabilities and provides fallbacks for older browsers.
