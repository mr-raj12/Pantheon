// Common types for the Pantheon application

export interface NavigationItem {
  name: string;
  href: string;
  img: string;
  type?: 'link' | 'cta';
}

export interface SectionProps {
  id?: string;
  className?: string;
}

export interface HeroSectionRefs {
  heroMainContainerRef: React.RefObject<HTMLDivElement | null>;
  heroMainLogoRef: React.RefObject<HTMLDivElement | null>;
  heroMainImageRef: React.RefObject<HTMLDivElement | null>;
  heroTextRef: React.RefObject<HTMLHeadingElement | null>;
  heroTextLogoRef: React.RefObject<HTMLDivElement | null>;
  hero1ContainerRef: React.RefObject<HTMLDivElement | null>;
}

export interface LoaderProps {
  src: string;
  size?: number;
  className?: string;
}

export interface ErrorBoundaryState {
  hasError: boolean;
  error?: Error;
}

export interface MetaData {
  title: string;
  description: string;
  image?: string;
  url?: string;
}

// Event types for future development
export interface Event {
  id: string;
  name: string;
  description: string;
  date: string;
  time: string;
  venue: string;
  image?: string;
  category: 'technical' | 'cultural' | 'workshop' | 'competition';
  registrationUrl?: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image?: string;
  social?: {
    github?: string;
    linkedin?: string;
    twitter?: string;
  };
}

export interface Sponsor {
  id: string;
  name: string;
  logo: string;
  website?: string;
  tier: 'title' | 'platinum' | 'gold' | 'silver' | 'bronze';
}
