'use client';
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useState } from "react";

gsap.registerPlugin(ScrollTrigger);

interface GalleryItem {
    id: number;
    title: string;
    category: 'events' | 'workshops' | 'hackathons' | 'community';
    image: string;
    description: string;
    date: string;
}

const galleryItems: GalleryItem[] = [
    {
        id: 1,
        title: 'Tech Summit 2024',
        category: 'events',
        image: '/events.jpg',
        description: 'Annual technology summit bringing together innovators',
        date: 'March 2024'
    },
    {
        id: 2,
        title: 'Code Workshop',
        category: 'workshops',
        image: '/dev.webp',
        description: 'Intensive coding workshop for developers',
        date: 'February 2024'
    },
    {
        id: 3,
        title: 'Hackathon Finals',
        category: 'hackathons',
        image: '/hackathon.jpeg',
        description: '48-hour coding challenge with amazing projects',
        date: 'January 2024'
    },
    {
        id: 4,
        title: 'Community Meetup',
        category: 'community',
        image: '/team.webp',
        description: 'Monthly community gathering and networking',
        date: 'December 2023'
    },
    {
        id: 5,
        title: 'Innovation Showcase',
        category: 'events',
        image: '/gallery.webp',
        description: 'Showcasing cutting-edge technology solutions',
        date: 'November 2023'
    },
    {
        id: 6,
        title: 'AI Workshop Series',
        category: 'workshops',
        image: '/events.jpg',
        description: 'Deep dive into artificial intelligence and machine learning',
        date: 'October 2023'
    }
];

const categories = [
    { key: 'all', label: 'All', color: 'from-purple-500 to-pink-500' },
    { key: 'events', label: 'Events', color: 'from-purple-500 to-purple-700' },
    { key: 'workshops', label: 'Workshops', color: 'from-pink-500 to-pink-700' },
    { key: 'hackathons', label: 'Hackathons', color: 'from-orange-500 to-orange-700' },
    { key: 'community', label: 'Community', color: 'from-blue-500 to-blue-700' }
];

const Gallery = () => {
    const [activeCategory, setActiveCategory] = useState('all');
    const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

    const filteredItems = activeCategory === 'all'
        ? galleryItems
        : galleryItems.filter(item => item.category === activeCategory);

    useGSAP(() => {
        // Hero section animation
        gsap.fromTo('.gallery-hero-title',
            { opacity: 0, y: 100 },
            {
                opacity: 1,
                y: 0,
                duration: 1.5,
                ease: 'power2.out',
                delay: 0.5
            }
        );

        // Filter buttons animation
        gsap.fromTo('.filter-btn',
            { opacity: 0, scale: 0.8 },
            {
                opacity: 1,
                scale: 1,
                duration: 0.6,
                stagger: 0.1,
                ease: 'back.out(1.7)',
                delay: 1
            }
        );

        // Gallery items animation
        gsap.fromTo('.gallery-item',
            {
                opacity: 0,
                y: 50,
                scale: 0.9
            },
            {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.8,
                stagger: 0.15,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: '.gallery-grid',
                    start: 'top 80%',
                    toggleActions: 'play none none reverse'
                }
            }
        );

        // Floating particles animation
        gsap.to('.floating-particle', {
            y: -20,
            duration: 3,
            repeat: -1,
            yoyo: true,
            ease: 'power2.inOut',
            stagger: 0.5
        });

        // Glitch effect for category labels
        gsap.to('.category-glitch', {
            textShadow: '2px 0 #ff00ff, -2px 0 #00ffff',
            duration: 0.1,
            repeat: -1,
            yoyo: true,
            repeatDelay: 3
        });
    }, [filteredItems]);

    const handleCategoryChange = (category: string) => {
        setActiveCategory(category);

        // Animate out current items
        gsap.to('.gallery-item', {
            opacity: 0,
            scale: 0.8,
            duration: 0.3,
            onComplete: () => {
                // Animate in new items after filter change
                gsap.fromTo('.gallery-item',
                    { opacity: 0, scale: 0.8 },
                    {
                        opacity: 1,
                        scale: 1,
                        duration: 0.5,
                        stagger: 0.1,
                        ease: 'back.out(1.7)'
                    }
                );
            }
        });
    };

    return (
        <div className="gallery-section min-h-screen bg-black relative overflow-hidden">
            {/* Background Effects */}
            <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-black to-pink-900/20"></div>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(120,58,237,0.15),transparent_50%)]"></div>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(244,114,182,0.15),transparent_50%)]"></div>

            {/* Animated Grid Background */}
            <div className="absolute inset-0 opacity-5">
                <div className="grid grid-cols-8 h-full">
                    {Array.from({ length: 8 }).map((_, i) => (
                        <div key={i} className="border-r border-purple-500/20"></div>
                    ))}
                </div>
            </div>

            {/* Floating Particles */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {Array.from({ length: 15 }).map((_, i) => (
                    <div
                        key={i}
                        className="floating-particle absolute w-3 h-3 bg-purple-500/20 rounded-full"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            animationDelay: `${Math.random() * 3}s`
                        }}
                    ></div>
                ))}
            </div>

            <div className="relative z-10 container mx-auto px-4 py-20">
                {/* Hero Section */}
                <div className="text-center mb-16">
                    <h1 className="gallery-hero-title gradient-title mb-6">Gallery</h1>
                    <p className="text-white/80 text-xl max-w-3xl mx-auto leading-relaxed">
                        Explore our journey through immersive visuals and memorable moments from events, workshops, and community gatherings
                    </p>
                </div>

                {/* Filter Buttons */}
                <div className="flex flex-wrap justify-center gap-4 mb-12">
                    {categories.map((category) => (
                        <button
                            key={category.key}
                            onClick={() => handleCategoryChange(category.key)}
                            className={`filter-btn px-6 py-3 rounded-full font-bold text-sm uppercase tracking-wider transition-all duration-300 transform hover:scale-105 ${activeCategory === category.key
                                ? `bg-gradient-to-r ${category.color} text-white shadow-lg`
                                : 'bg-white/10 text-white/70 hover:bg-white/20 backdrop-blur-sm border border-white/20'
                                }`}
                        >
                            <span className="category-glitch">{category.label}</span>
                        </button>
                    ))}
                </div>

                {/* Gallery Grid */}
                <div className="gallery-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                    {filteredItems.map((item, index) => (
                        <div
                            key={item.id}
                            className="gallery-item group cursor-pointer"
                            onClick={() => setSelectedItem(item)}
                        >
                            <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-purple-900/20 to-pink-900/20 backdrop-blur-sm border border-white/10 hover:border-white/30 transition-all duration-500">
                                {/* Image Container */}
                                <div className="relative h-64 overflow-hidden">
                                    <img
                                        src={item.image}
                                        alt={item.title}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>

                                    {/* Category Badge */}
                                    <div className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-gradient-to-r ${item.category === 'events' ? 'from-purple-500 to-purple-700' :
                                        item.category === 'workshops' ? 'from-pink-500 to-pink-700' :
                                            item.category === 'hackathons' ? 'from-orange-500 to-orange-700' :
                                                'from-blue-500 to-blue-700'
                                        } text-white`}>
                                        {item.category}
                                    </div>

                                    {/* Hover Overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-purple-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                        <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm border border-white/30">
                                            <div className="w-0 h-0 border-l-[12px] border-l-white border-t-[8px] border-t-transparent border-b-[8px] border-b-transparent ml-1"></div>
                                        </div>
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="p-6">
                                    <div className="flex justify-between items-start mb-3">
                                        <h3 className="text-xl font-bold text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-pink-400 group-hover:bg-clip-text transition-all duration-300">
                                            {item.title}
                                        </h3>
                                        <span className="text-sm text-white/60 font-medium">
                                            {item.date}
                                        </span>
                                    </div>
                                    <p className="text-white/70 text-sm leading-relaxed">
                                        {item.description}
                                    </p>

                                    {/* Decorative Line */}
                                    <div className="mt-4 w-full h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent"></div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Load More Button */}
                <div className="text-center mt-16">
                    <button className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full text-white font-bold text-lg hover:from-purple-500 hover:to-pink-500 transition-all duration-300 transform hover:scale-105 shadow-lg">
                        Load More Memories
                    </button>
                </div>
            </div>

            {/* Modal for Selected Item */}
            {selectedItem && (
                <div
                    className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4"
                    onClick={() => setSelectedItem(null)}
                >
                    <div
                        className="max-w-4xl w-full bg-gradient-to-br from-purple-900/40 to-pink-900/40 backdrop-blur-md border border-white/20 rounded-2xl overflow-hidden"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="relative h-96">
                            <img
                                src={selectedItem.image}
                                alt={selectedItem.title}
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                            <button
                                onClick={() => setSelectedItem(null)}
                                className="absolute top-4 right-4 w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm border border-white/30 text-white hover:bg-white/30 transition-all duration-300"
                            >
                                ✕
                            </button>
                        </div>
                        <div className="p-8">
                            <div className="flex justify-between items-start mb-4">
                                <h2 className="text-3xl font-bold text-white">{selectedItem.title}</h2>
                                <span className="text-white/60 font-medium">{selectedItem.date}</span>
                            </div>
                            <p className="text-white/80 text-lg leading-relaxed mb-6">
                                {selectedItem.description}
                            </p>
                            <div className={`inline-block px-4 py-2 rounded-full text-sm font-bold uppercase tracking-wider bg-gradient-to-r ${selectedItem.category === 'events' ? 'from-purple-500 to-purple-700' :
                                selectedItem.category === 'workshops' ? 'from-pink-500 to-pink-700' :
                                    selectedItem.category === 'hackathons' ? 'from-orange-500 to-orange-700' :
                                        'from-blue-500 to-blue-700'
                                } text-white`}>
                                {selectedItem.category}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Gallery;