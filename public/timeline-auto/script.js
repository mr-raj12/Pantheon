// Timeline Car Animation Script
// This script handles the car movement along the timeline as the user scrolls
// and makes the car animation restart when it comes back into view

class TimelineCarAnimation {
    constructor() {
        this.carElements = {
            auto1: document.querySelector('.auto1'),
            auto2: document.querySelector('.auto2'),
            auto3: document.querySelector('.auto3'),
            auto4: document.querySelector('.auto4')
        };
        
        this.pointElements = document.querySelectorAll('.points');
        this.timelineContainer = document.querySelector('.home_five');
        
        this.animationState = {
            auto1: false,
            auto2: false,
            auto3: false,
            auto4: false
        };
        
        this.init();
    }
    
    init() {
        this.setupIntersectionObserver();
        this.setupScrollAnimation();
        this.addResetOnReEntry();
    }
    
    setupIntersectionObserver() {
        const observerOptions = {
            threshold: 0.3,
            rootMargin: '-50px 0px -50px 0px'
        };
        
        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.startTimelineAnimation();
                } else {
                    this.resetAnimation();
                }
            });
        }, observerOptions);
        
        if (this.timelineContainer) {
            this.observer.observe(this.timelineContainer);
        }
    }
    
    setupScrollAnimation() {
        let ticking = false;
        
        const updateAnimation = () => {
            if (!this.timelineContainer) return;
            
            const rect = this.timelineContainer.getBoundingClientRect();
            const windowHeight = window.innerHeight;
            const containerHeight = rect.height;
            
            // Calculate scroll progress within the timeline container
            let scrollProgress = 0;
            
            if (rect.top <= windowHeight * 0.5 && rect.bottom >= windowHeight * 0.5) {
                scrollProgress = Math.max(0, Math.min(1, 
                    (windowHeight * 0.5 - rect.top) / (containerHeight * 0.8)
                ));
            }
            
            this.updateCarPositions(scrollProgress);
            ticking = false;
        };
        
        const requestTick = () => {
            if (!ticking) {
                requestAnimationFrame(updateAnimation);
                ticking = true;
            }
        };
        
        window.addEventListener('scroll', requestTick);
        window.addEventListener('resize', requestTick);
    }
    
    updateCarPositions(progress) {
        // Define timeline stages based on scroll progress
        const stages = [
            { progress: 0, cars: [] },
            { progress: 0.15, cars: ['auto1'] },
            { progress: 0.35, cars: ['auto1', 'auto2'] },
            { progress: 0.55, cars: ['auto2'] },
            { progress: 0.75, cars: ['auto3'] },
            { progress: 0.9, cars: ['auto3', 'auto4'] },
            { progress: 1, cars: ['auto4'] }
        ];
        
        // Find current stage
        let currentStage = stages[0];
        for (let i = 1; i < stages.length; i++) {
            if (progress >= stages[i].progress) {
                currentStage = stages[i];
            }
        }
        
        // Update car visibility and positions
        Object.keys(this.carElements).forEach(carKey => {
            const car = this.carElements[carKey];
            if (!car) return;
            
            if (currentStage.cars.includes(carKey)) {
                this.activateCar(carKey);
            } else {
                this.deactivateCar(carKey);
            }
        });
        
        // Animate points based on progress
        this.animatePoints(progress);
    }
    
    activateCar(carKey) {
        const car = this.carElements[carKey];
        if (!car || this.animationState[carKey]) return;
        
        // Remove inactive class and add active class
        car.classList.remove('inactive');
        car.classList.add(`${carKey}Active`);
        
        this.animationState[carKey] = true;
        
        // Add smooth transition effect
        car.style.opacity = '1';
        car.style.transform = 'scale(1)';
        
        // Add a subtle bounce effect
        setTimeout(() => {
            car.style.transform = 'scale(1.05)';
            setTimeout(() => {
                car.style.transform = 'scale(1)';
            }, 200);
        }, 100);
    }
    
    deactivateCar(carKey) {
        const car = this.carElements[carKey];
        if (!car || !this.animationState[carKey]) return;
        
        car.classList.add('inactive');
        car.classList.remove(`${carKey}Active`);
        
        this.animationState[carKey] = false;
        
        // Fade out effect
        car.style.opacity = '0';
    }
    
    animatePoints(progress) {
        this.pointElements.forEach((point, index) => {
            const pointProgress = (index + 1) / this.pointElements.length;
            
            if (progress >= pointProgress - 0.1) {
                point.style.opacity = '1';
                point.style.transform = 'translateY(0) scale(1)';
                
                // Add stagger effect
                setTimeout(() => {
                    point.classList.add('visible');
                }, index * 100);
            } else {
                point.style.opacity = '0.3';
                point.style.transform = 'translateY(20px) scale(0.9)';
                point.classList.remove('visible');
            }
        });
    }
    
    startTimelineAnimation() {
        // Trigger the initial animation sequence
        if (this.timelineContainer) {
            this.timelineContainer.classList.add('timeline-active');
        }
    }
    
    resetAnimation() {
        // Reset all cars to initial state
        Object.keys(this.carElements).forEach(carKey => {
            const car = this.carElements[carKey];
            if (!car) return;
            
            car.classList.add('inactive');
            car.classList.remove(`${carKey}Active`);
            car.style.opacity = '0';
            car.style.transform = 'scale(1)';
            
            this.animationState[carKey] = false;
        });
        
        // Reset points
        this.pointElements.forEach(point => {
            point.style.opacity = '0.3';
            point.style.transform = 'translateY(20px) scale(0.9)';
            point.classList.remove('visible');
        });
        
        if (this.timelineContainer) {
            this.timelineContainer.classList.remove('timeline-active');
        }
    }
    
    addResetOnReEntry() {
        // Enhanced intersection observer for re-entry detection
        const reEntryObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Small delay to ensure smooth re-animation
                    setTimeout(() => {
                        this.resetAnimation();
                        setTimeout(() => {
                            this.startTimelineAnimation();
                        }, 100);
                    }, 50);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '50px 0px 50px 0px'
        });
        
        if (this.timelineContainer) {
            reEntryObserver.observe(this.timelineContainer);
        }
    }
}

// Enhanced scroll-based car movement
class ScrollBasedCarMovement {
    constructor() {
        this.cars = document.querySelectorAll('[class*="auto"]');
        this.timeline = document.querySelector('.stats_data');
        this.init();
    }
    
    init() {
        this.setupSmoothScrollAnimation();
    }
    
    setupSmoothScrollAnimation() {
        let ticking = false;
        
        const animate = () => {
            this.cars.forEach(car => {
                if (!car.classList.contains('inactive')) {
                    this.addDynamicMovement(car);
                }
            });
            ticking = false;
        };
        
        const requestTick = () => {
            if (!ticking) {
                requestAnimationFrame(animate);
                ticking = true;
            }
        };
        
        window.addEventListener('scroll', requestTick);
    }
    
    addDynamicMovement(car) {
        const rect = car.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        
        // Add floating animation
        const time = Date.now() * 0.002;
        const floatY = Math.sin(time) * 2;
        
        if (rect.top < windowHeight && rect.bottom > 0) {
            car.style.transform += ` translateY(${floatY}px)`;
        }
    }
}

// Utility functions for enhanced animations
const AnimationUtils = {
    easeOutCubic: (t) => 1 - Math.pow(1 - t, 3),
    easeInOutCubic: (t) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2,
    
    createRippleEffect: (element) => {
        const ripple = document.createElement('div');
        ripple.className = 'ripple-effect';
        ripple.style.cssText = `
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.6);
            transform: scale(0);
            animation: ripple 0.6s linear;
            pointer-events: none;
            width: 20px;
            height: 20px;
            left: 50%;
            top: 50%;
            margin-left: -10px;
            margin-top: -10px;
        `;
        
        element.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    }
};

// CSS Animation for ripple effect
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    .timeline-active {
        animation: timelineEntry 0.8s ease-out;
    }
    
    @keyframes timelineEntry {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .points.visible {
        animation: pointPulse 0.6s ease-out;
    }
    
    @keyframes pointPulse {
        0% {
            transform: scale(0.8);
        }
        50% {
            transform: scale(1.1);
        }
        100% {
            transform: scale(1);
        }
    }
    
    .auto1, .auto2, .auto3, .auto4 {
        transition: opacity 0.5s ease, transform 0.3s ease;
    }
    
    .auto1:hover, .auto2:hover, .auto3:hover, .auto4:hover {
        transform: scale(1.05) !important;
        filter: brightness(1.1);
    }
`;
document.head.appendChild(style);

// Initialize the animation system when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new TimelineCarAnimation();
    new ScrollBasedCarMovement();
    
    // Add click handlers for interactive elements
    document.querySelectorAll('.points').forEach(point => {
        point.addEventListener('click', () => {
            AnimationUtils.createRippleEffect(point);
        });
    });
});

// Handle page visibility change to reset animations
document.addEventListener('visibilitychange', () => {
    if (!document.hidden) {
        // Page became visible again, reinitialize animations
        setTimeout(() => {
            new TimelineCarAnimation();
        }, 100);
    }
});

// Export for potential external use
window.TimelineCarAnimation = TimelineCarAnimation;
window.ScrollBasedCarMovement = ScrollBasedCarMovement;
window.AnimationUtils = AnimationUtils;
