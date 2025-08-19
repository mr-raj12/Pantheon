
import { HackQuestNavbar, HackQuestAbout, HackQuestTracks } from '@/components/HackQuest';
import GlitchText from '@/components/jsrepo/TextAnimations';

export const metadata = {
  title: "HackQuest - Pantheon 2025",
  description: "Join HackQuest, the premier hackathon at Pantheon 2025.",
};

export default function HackQuestPage() {
  return (
    <div className="relative" style={{ overflowY: 'auto', minHeight: '100vh' }} data-page="hackquest">
      {/* HackQuest Navbar */}
      <HackQuestNavbar />
      
      {/* Hero Section with Space Background */}
      <div className="relative min-h-screen">
        {/* Background Space Animation - Fixed position to avoid scroll interference */}
      <div className="fixed inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <iframe
          src="/space/index.html"
          title="HackQuest Space Background"
          className="w-full h-full border-none"
          style={{ 
            pointerEvents: 'none',
            transform: 'scale(1.1)',
            filter: 'brightness(0.7)'
          }}
        />
      </div>
      
      {/* Hero Content Overlay */}
      <div className="relative z-10 flex items-center justify-center min-h-screen bg-black/20"
           style={{ position: 'relative' }}>
        <div className="text-center px-6 max-w-4xl mx-auto">
          {/* Main Title */}
          <div className="mb-8">
            <h1 
              className="text-6xl md:text-8xl font-bold mb-4"
              style={{
                fontFamily: '"Martian Mono", monospace',
                background: 'linear-gradient(135deg, #fff9cb 0%, #ffb0c4 50%, #00f8f1 100%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                textShadow: '0 0 30px rgba(255, 249, 203, 0.5)'
              }}
            >
            <GlitchText
              speed={1}
              enableShadows={true}
              enableOnHover={false}
              className="text-6xl md:text-8xl font-bold"
            >
              HACKQUEST
            </GlitchText>
            </h1>
            <div 
              className="text-xl md:text-2xl text-gray-300 mb-2"
              style={{ fontFamily: '"Martian Mono", monospace' }}
            >
              PANTHEON 2025
            </div>
            <div 
              className="text-lg text-gray-400"
              style={{ fontFamily: '"Martian Mono", monospace' }}
            >
              SEPTEMBER 5-7, 2025
            </div>
          </div>

          {/* Description */}
          <div className="mb-12">
            <div 
              className="text-lg md:text-xl text-gray-300 leading-relaxed max-w-3xl mx-auto"
              style={{ fontFamily: '"Martian Mono", monospace' }}
            >
              {/* <TypingAnimation 
                text="Enter the digital frontier where innovation meets infinity. HackQuest challenges you to push beyond the event horizon of possibility."
                speed={50}
                className="text-lg md:text-xl text-gray-300 leading-relaxed"
                style={{ fontFamily: '"Martian Mono", monospace' }}
              /> */}
            </div>
          </div>

          {/* Call to Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <button
              className="px-8 py-4 text-lg font-bold text-black rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg"
              style={{
                background: 'linear-gradient(135deg, #fff9cb 0%, #ffb0c4 100%)',
                fontFamily: '"Martian Mono", monospace',
                boxShadow: '0 0 20px rgba(255, 249, 203, 0.3)'
              }}
            >
              REGISTER NOW
            </button>
            
            <button
              className="px-8 py-4 text-lg font-bold text-white border-2 rounded-lg transition-all duration-300 hover:scale-105"
              style={{
                borderColor: '#00f8f1',
                fontFamily: '"Martian Mono", monospace',
                background: 'rgba(0, 248, 241, 0.1)',
                boxShadow: '0 0 20px rgba(0, 248, 241, 0.2)'
              }}
            >
              LEARN MORE
            </button>
          </div>

          {/* Event Stats */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-2xl mx-auto">
            <div className="text-center">
              <div 
                className="text-3xl font-bold mb-2"
                style={{ 
                  color: '#fff9cb',
                  fontFamily: '"Martian Mono", monospace'
                }}
              >
                48
              </div>
              <div 
                className="text-gray-400 text-sm"
                style={{ fontFamily: '"Martian Mono", monospace' }}
              >
                HOURS
              </div>
            </div>
            
            <div className="text-center">
              <div 
                className="text-3xl font-bold mb-2"
                style={{ 
                  color: '#ffb0c4',
                  fontFamily: '"Martian Mono", monospace'
                }}
              >
                500+
              </div>
              <div 
                className="text-gray-400 text-sm"
                style={{ fontFamily: '"Martian Mono", monospace' }}
              >
                PARTICIPANTS
              </div>
            </div>
            
            <div className="text-center">
              <div 
                className="text-3xl font-bold mb-2"
                style={{ 
                  color: '#00f8f1',
                  fontFamily: '"Martian Mono", monospace'
                }}
              >
              ₹1L+
              </div>
              <div 
                className="text-gray-400 text-sm"
                style={{ fontFamily: '"Martian Mono", monospace' }}
              >
                PRIZES
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <div className="flex flex-col items-center text-gray-400">
          <div 
            className="text-sm mb-2"
            style={{ fontFamily: '"Martian Mono", monospace' }}
          >
            SCROLL TO EXPLORE
          </div>
          <div className="w-px h-12 bg-gradient-to-b from-gray-400 to-transparent animate-pulse"></div>
        </div>
      </div>
    </div>
    
    {/* Additional Sections */}
    <div className="hackquest-section">
      <HackQuestAbout />
    </div>
    <div className="hackquest-section">
      <HackQuestTracks />
    </div>
    </div>
  );
}
