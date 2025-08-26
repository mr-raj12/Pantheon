'use client'

import React from 'react';

const TermsAndConditionsPage = () => {
  return (
    <div 
      className="min-h-screen text-gray-300 py-16 px-6 relative overflow-hidden"
      style={{
        background: `linear-gradient(
          223.17deg,
          rgb(28, 24, 41) 0%,
          rgb(27, 24, 40) 8.61%,
          rgb(25, 23, 36) 17.21%,
          rgb(22, 21, 32) 25.82%,
          rgb(20, 19, 28) 34.42%,
          rgb(18, 18, 24) 43.03%,
          rgb(17, 17, 23) 51.63%
        )`,
        fontFamily: '"Round", sans-serif'
      }}
    >
      {/* Subtle background glow */}
      <div className="absolute inset-0 opacity-30">
        <div 
          className="w-full h-full"
          style={{
            background: 'radial-gradient(ellipse at center top, #fff9cb 0%, transparent 80%)',
            filter: 'blur(120px)'
          }}
        />
      </div>

      <div className="w-full max-w-4xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 
            className="text-4xl md:text-5xl font-bold mb-4"
            style={{ 
              color: '#fff9cb',
              fontFamily: '"Round Bold", sans-serif'
            }}
          >
            PANTHEON 2025
          </h1>
          <h2 
            className="text-2xl md:text-3xl font-bold mb-6"
            style={{ 
              color: '#ffb0c4',
              fontFamily: '"Round Bold", sans-serif'
            }}
          >
            Code of Conduct for BIT Students
          </h2>
          <p className="text-lg text-gray-300 leading-relaxed max-w-3xl mx-auto">
            To ensure the orderly, fair, and safe conduct of PANTHEON 2025, all participants are required to comply with the following rules and regulations. Non-compliance may lead to strict disciplinary action.
          </p>
        </div>

        {/* Terms Sections */}
        <div className="space-y-10">
          {/* Registration & Eligibility */}
          <section 
            className="bg-black/20 rounded-lg p-8"
            style={{ border: '1px solid rgba(255, 176, 196, 0.25)' }}
          >
            <h3 
              className="text-2xl font-bold mb-6"
              style={{ 
                color: '#fff9cb',
                fontFamily: '"Round Bold", sans-serif'
              }}
            >
              Registration & Eligibility
            </h3>
            <div className="space-y-4 text-gray-300">
              <div>
                <span className="font-bold text-white">1. Mandatory Registration</span> - Every student must individually register for PANTHEON. Only registered students will be permitted to attend both day and night events.
              </div>
              <div>
                <span className="font-bold text-white">2. Event Access</span> - No student or day scholar will be allowed to participate in any event without prior registration.
              </div>
              <div>
                <span className="font-bold text-white">3. External Participants</span> - Students from outside BIT and Day Scholars are strictly prohibited from attending night events without prior approval from the faculty coordinator.
              </div>
              <div>
                <span className="font-bold text-white">4. Validity of Registration</span> - Registration is valid only for bonafide students of recognized universities and must be endorsed by their respective Dean/Professor.
              </div>
              <div>
                <span className="font-bold text-white">5. Team Participation</span> - A participant may be a member of only one team throughout PANTHEON. Registration status of winning teams will be verified to ensure fairness.
              </div>
            </div>
          </section>

          {/* Identification & Entry */}
          <section 
            className="bg-black/20 rounded-lg p-8"
            style={{ border: '1px solid rgba(255, 176, 196, 0.25)' }}
          >
            <h3 
              className="text-2xl font-bold mb-6"
              style={{ 
                color: '#fff9cb',
                fontFamily: '"Round Bold", sans-serif'
              }}
            >
              Identification & Entry
            </h3>
            <div className="space-y-4 text-gray-300">
              <div>
                <span className="font-bold text-white">6. PANTHEON ID</span> - Registered students will be issued a PANTHEON ID after verification with their Institute ID and a valid government ID (Aadhar, PAN, Driving License, etc.).
              </div>
              <div>
                <span className="font-bold text-white">7. Institute ID</span> - Students must carry their Institute ID at all times. Entry to the venue will only be permitted after verification.
              </div>
              <div>
                <span className="font-bold text-white">8. Designated Entry/Exit</span> - Students must use only the gates and routes designated for entry and exit.
              </div>
            </div>
          </section>

          {/* Accommodation & Logistics */}
          <section 
            className="bg-black/20 rounded-lg p-8"
            style={{ border: '1px solid rgba(255, 176, 196, 0.25)' }}
          >
            <h3 
              className="text-2xl font-bold mb-6"
              style={{ 
                color: '#fff9cb',
                fontFamily: '"Round Bold", sans-serif'
              }}
            >
              Accommodation & Logistics
            </h3>
            <div className="space-y-4 text-gray-300">
              <div>
                <span className="font-bold text-white">9. Accommodation</span> - No accommodation will be provided unless prior permission has been granted by the Faculty Coordinator.
              </div>
              <div>
                <span className="font-bold text-white">10. Personal Belongings</span> - Participants are solely responsible for their belongings. The institute will not be liable for any loss or damage.
              </div>
            </div>
          </section>

          {/* Conduct & Behavior */}
          <section 
            className="bg-black/20 rounded-lg p-8"
            style={{ border: '1px solid rgba(255, 176, 196, 0.25)' }}
          >
            <h3 
              className="text-2xl font-bold mb-6"
              style={{ 
                color: '#fff9cb',
                fontFamily: '"Round Bold", sans-serif'
              }}
            >
              Conduct & Behavior
            </h3>
            <div className="space-y-4 text-gray-300">
              <div>
                <span className="font-bold text-white">11. Dress Code</span> - Participants are expected to maintain a decent dress code, appropriate for the decorum of the event.
              </div>
              <div>
                <span className="font-bold text-white">12. Respectful Behavior</span> - All students must maintain respectful and courteous conduct towards fellow participants, faculty, staff, and guests.
              </div>
              <div>
                <span className="font-bold text-white">13. Prohibited Behavior</span> - Any form of discrimination, harassment, or bullying on the basis of race, gender, religion, ethnicity, sexual orientation, disability, or any other grounds is strictly forbidden.
              </div>
              <div>
                <span className="font-bold text-white">14. Disruptive Conduct</span> - Misconduct, unruly behavior, or any action that disrupts the event may lead to expulsion.
              </div>
              <div>
                <span className="font-bold text-white">15. Substance Prohibition</span> - The possession or consumption of alcohol, drugs, or any form of intoxicants is strictly prohibited as per institute rules.
              </div>
              <div>
                <span className="font-bold text-white">16. Vehicles</span> - The use of personal motor vehicles (two-wheelers, cars, or similar) within the BIT Mesra campus by participants or guests is strictly prohibited.
              </div>
            </div>
          </section>

          {/* Property & Institutional Integrity */}
          <section 
            className="bg-black/20 rounded-lg p-8"
            style={{ border: '1px solid rgba(255, 176, 196, 0.25)' }}
          >
            <h3 
              className="text-2xl font-bold mb-6"
              style={{ 
                color: '#fff9cb',
                fontFamily: '"Round Bold", sans-serif'
              }}
            >
              Property & Institutional Integrity
            </h3>
            <div className="space-y-4 text-gray-300">
              <div>
                <span className="font-bold text-white">17. Institute Property</span> - Any intentional or negligent damage to college property will lead to immediate disqualification, disciplinary action, and recovery of damages.
              </div>
              <div>
                <span className="font-bold text-white">18. Institute Decorum</span> - Students are expected to uphold the values and reputation of the institute throughout PANTHEON.
              </div>
            </div>
          </section>

          {/* Compliance & Authority */}
          <section 
            className="bg-black/20 rounded-lg p-8"
            style={{ border: '1px solid rgba(255, 176, 196, 0.25)' }}
          >
            <h3 
              className="text-2xl font-bold mb-6"
              style={{ 
                color: '#fff9cb',
                fontFamily: '"Round Bold", sans-serif'
              }}
            >
              Compliance & Authority
            </h3>
            <div className="space-y-4 text-gray-300">
              <div>
                <span className="font-bold text-white">19. Organizers' Instructions</span> - Participants must follow all instructions given by the PANTHEON Organizing Committee.
              </div>
              <div>
                <span className="font-bold text-white">20. Disciplinary Action</span> - Any violation of this Code of Conduct may result in cancellation of the PANTHEON ID, disqualification from events, and further disciplinary measures.
              </div>
              <div>
                <span className="font-bold text-white">21. Final Decision</span> - The decision of Team PANTHEON will be final and binding. No objections or appeals will be entertained.
              </div>
            </div>
          </section>
        </div>

        {/* Footer Note */}
        <div className="mt-12 text-center">
          <div 
            className="inline-block bg-black/30 rounded-lg p-6"
            style={{ border: '1px solid rgba(255, 176, 196, 0.25)' }}
          >
            <p 
              className="text-lg font-bold mb-2"
              style={{ color: '#ffb0c4' }}
            >
              By participating in PANTHEON 2025, you acknowledge that you have read, understood, and agree to comply with all terms and conditions outlined above.
            </p>
            <p className="text-sm text-gray-400">
              For any queries, please contact the organizing committee.
            </p>
          </div>
        </div>

        {/* Back to Top or Home Button */}
        <div className="mt-8 text-center">
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="px-8 py-3 rounded-lg font-bold transition-all duration-300 hover:scale-105"
            style={{
              background: 'linear-gradient(135deg, #fff9cb, #ffb0c4)',
              color: '#1c1829',
              fontFamily: '"Round Bold", sans-serif'
            }}
          >
            Back to Top
          </button>
        </div>
      </div>
    </div>
  );
};

export default TermsAndConditionsPage;