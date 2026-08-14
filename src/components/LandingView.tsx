import React, { useState } from 'react';
import { ActiveScreen, CivicIssue } from '../types';
import { 
  PlusCircle, 
  MapPin, 
  Clock, 
  Camera, 
  TrendingUp, 
  CheckCircle2, 
  Share2, 
  Mail, 
  Droplet, 
  Trash2, 
  Lightbulb, 
  AlertTriangle,
  ArrowRight
} from 'lucide-react';

interface LandingViewProps {
  onNavigate: (screen: ActiveScreen) => void;
  onSelectIssue: (issueId: string) => void;
  issues: CivicIssue[];
}

export const LandingView: React.FC<LandingViewProps> = ({
  onNavigate,
  onSelectIssue,
  issues
}) => {
  const [activeMapPin, setActiveMapPin] = useState<'streetlight' | 'water' | 'trash' | 'pothole'>('streetlight');

  return (
    <div id="landing-page-view" className="w-full flex flex-col">
      {/* Hero Section */}
      <section className="relative w-full pt-8 md:pt-12 pb-20 md:pb-28 overflow-hidden bg-white border-b border-[#c4c5d5]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Hero Content (Left) */}
          <div className="col-span-1 lg:col-span-5 flex flex-col gap-6 z-10">
            <div className="inline-flex items-center gap-2 bg-[#dde1ff]/40 text-[#00288e] px-3.5 py-1 rounded-full text-xs font-semibold w-fit border border-[#dde1ff]">
              <span className="w-2 h-2 rounded-full bg-[#00288e] animate-pulse"></span>
              Connecting citizens and city ops
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#1a1b22] leading-[1.12]">
              Make your neighborhood <span className="text-[#00288e]">better.</span>
            </h1>

            <p className="text-base sm:text-lg text-[#444653] leading-relaxed max-w-lg">
              Report local civic problems, track progress, and see what’s being resolved around you in real-time. Transparent municipal operations start here.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <button
                id="hero-report-issue-btn"
                onClick={() => onNavigate('report-wizard')}
                className="bg-[#00288e] text-white font-medium text-sm sm:text-base px-6 py-3.5 rounded-lg hover:bg-[#1e40af] shadow-sm transition-all active:scale-95 border-t border-white/20 flex items-center justify-center gap-2 group"
              >
                <PlusCircle className="w-5 h-5 group-hover:rotate-90 transition-transform" />
                <span>Report an Issue</span>
              </button>

              <button
                id="hero-explore-btn"
                onClick={() => onNavigate('citizen-dashboard')}
                className="bg-white text-[#1a1b22] font-medium text-sm sm:text-base px-6 py-3.5 rounded-lg border border-[#c4c5d5] hover:bg-[#f4f2fc] transition-all active:scale-95 flex items-center justify-center gap-2"
              >
                <span>Explore Local Issues</span>
                <ArrowRight className="w-4 h-4 text-[#444653]" />
              </button>
            </div>

            {/* Avatars & Community Metric */}
            <div className="flex items-center gap-4 mt-4 pt-6 border-t border-[#c4c5d5]/50">
              <div className="flex -space-x-3">
                <img
                  className="w-10 h-10 rounded-full border-2 border-white object-cover z-30 shadow-xs"
                  alt="Civic citizen user"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBKGADLaQOKKSlv2Lu82aXgpQ1GHDD6TQ5993frUXwiCHZHZc9NOUX1d-Wy9yJakyESMZtp0Ut3hetHwrVqLN7vVENmPMnIXPNgokAgBDYj-uH2QhH_klm7puE6PZdx-BLfKRgPJn_UvWsygj30VtVSYioMWadFPp0-Go1TsD1q-YU1aAknETbSERa2hT-_xBIBLeKCbiVl0YBIuQRGxXD7GU98GH3t4hv0lSWqF59K45NrdCIyeYWJog"
                />
                <img
                  className="w-10 h-10 rounded-full border-2 border-white object-cover z-20 shadow-xs"
                  alt="Municipal field worker"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCJhQBjzGx_j77KZ_qcdA0N6DDInOWiCVXPUpKX-U4B2QJkowlfwgW2ppSulg4IwKkI3yttoZCYqPejpD2PRNGBTmMJaASJ0c18H6MrVvg3XoEFm4V27dvnMfsDWDjkZ4SkQbof_wBRUFDLQI6VkZ26xfXBgji8e4nY9_Z0FwsPbEWqso6QXyslK-W2BDrUZG5Aub3PddxEscE2H972kycePD8MoSkVBaoyh-Ka_lPWIzsxUafSss55gA"
                />
                <img
                  className="w-10 h-10 rounded-full border-2 border-white object-cover z-10 shadow-xs"
                  alt="City resident"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDNNuMd74nwl1pqvpQtIvra_-acPZuGbo_s23TmhahhwXF4uDRnTB_sHKzpRCDFAc33F8s3h2YWj6LJi4xzJXmStkbjPw3aO8JDzWR8nMPqplZTIyJsuFIoMZyjvvVCtim4QV3k80LU4vqKvEwscyw4nGf21-WzyCxF7YV3Y1YwkyzNxR_Mu7FwifeMk5ghVtyGsg-i00Slk1Az0vd5pCEeOzAUX9W9G168hg3F0b8_L-mj_l2uUwD7Wg"
                />
              </div>
              <div className="text-xs sm:text-sm text-[#444653]">
                <span className="text-[#1a1b22] font-bold text-base">14,203+</span> issues resolved this month
              </div>
            </div>
          </div>

          {/* Hero Visual 3D Map (Right) */}
          <div className="col-span-1 lg:col-span-7 relative h-[480px] sm:h-[540px] lg:h-[600px] w-full rounded-2xl overflow-hidden shadow-xl border border-[#c4c5d5] bg-[#f4f2fc]">
            {/* Base Map Image */}
            <img
              className="absolute inset-0 w-full h-full object-cover mix-blend-multiply opacity-90 transition-transform duration-700 hover:scale-105"
              alt="Urban top-down map with neighborhood districts"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBhngcPrhj2qUhHxZoBDBu2yHYzyGsL6y2_J55ONCg0-IEBqFCFLQMOPgn1EAuKpypLEj2y_-E_9zJZFJSlvNbGNbT9iGuIHkzS-cWTPAYJhELOgreOaPJur5LCYRkDFpxYEb_Nul2qQMt_-sruLOuWRwKpYrKaq482WQghFwGZAR70kvmi_IC01O-ns_WOvwhcfUGP4xySa5UHjHYT--IrLN8Wxi_ug3Q7Sq1Nv7fVB4PwW7qtZdr-6Q"
            />

            {/* Decorative Grid overlay */}
            <div className="absolute inset-0 bg-[radial-gradient(#00288e_1px,transparent_1px)] [background-size:24px_24px] opacity-10 pointer-events-none"></div>

            {/* Floating Issue Card (Streetlight #1042) */}
            <div 
              id="hero-floating-card-1042"
              onClick={() => onSelectIssue('CC-1042')}
              className="absolute top-[28%] right-[10%] sm:right-[15%] bg-white/95 backdrop-blur-xl p-4 rounded-xl shadow-[0_12px_36px_rgba(0,0,0,0.16)] border border-[#c4c5d5]/80 w-64 sm:w-72 transform hover:-translate-y-1 transition-all cursor-pointer z-30"
            >
              <div className="flex items-start justify-between mb-2">
                <div className="bg-[#00288e]/10 p-2 rounded-lg text-[#00288e]">
                  <span className="material-symbols-outlined text-[20px]">lightbulb</span>
                </div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-[#86f2e4]/30 text-[#006a61] text-[11px] font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#006a61]"></span> Assigned
                </span>
              </div>
              <h3 className="text-sm font-bold text-[#1a1b22] hover:text-[#00288e] transition-colors">Streetlight not working</h3>
              <p className="text-xs text-[#444653] mt-1 line-clamp-2 leading-relaxed">
                Complete darkness at the corner of 4th and Market. Dangerous for pedestrians.
              </p>
              <div className="mt-3 flex items-center justify-between text-xs font-mono text-[#757684] pt-2 border-t border-[#eeedf7]">
                <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> 2 hrs ago</span>
                <span className="text-[#00288e] font-semibold">#1042</span>
              </div>
            </div>

            {/* Map Marker 1 - Water */}
            <div 
              id="map-pin-water"
              onClick={() => setActiveMapPin('water')}
              className="absolute top-[22%] left-[22%] group cursor-pointer z-20"
            >
              <div className="w-9 h-9 bg-white rounded-full shadow-md flex items-center justify-center border border-[#c4c5d5] text-[#006a61] group-hover:border-[#00288e] group-hover:text-[#00288e] group-hover:scale-110 transition-all">
                <Droplet className="w-4 h-4 text-cyan-600" />
              </div>
              <div className="absolute w-2.5 h-2.5 bg-[#444653] group-hover:bg-[#00288e] rounded-full -bottom-1 left-1/2 -translate-x-1/2"></div>
              {activeMapPin === 'water' && (
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-[#1a1b22] text-white text-[11px] px-2.5 py-1 rounded shadow-lg whitespace-nowrap z-40">
                  Water Line Rupture • West Ave
                </div>
              )}
            </div>

            {/* Map Marker 2 - Trash */}
            <div 
              id="map-pin-trash"
              onClick={() => setActiveMapPin('trash')}
              className="absolute bottom-[35%] left-[28%] group cursor-pointer z-20"
            >
              <div className="w-9 h-9 bg-white rounded-full shadow-md flex items-center justify-center border border-[#c4c5d5] text-[#444653] group-hover:border-[#00288e] group-hover:text-[#00288e] group-hover:scale-110 transition-all">
                <Trash2 className="w-4 h-4 text-amber-700" />
              </div>
              <div className="absolute w-2.5 h-2.5 bg-[#444653] group-hover:bg-[#00288e] rounded-full -bottom-1 left-1/2 -translate-x-1/2"></div>
              {activeMapPin === 'trash' && (
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-[#1a1b22] text-white text-[11px] px-2.5 py-1 rounded shadow-lg whitespace-nowrap z-40">
                  Sanitation Pickup • Elm Park
                </div>
              )}
            </div>

            {/* Map Marker 3 - Pothole */}
            <div 
              id="map-pin-pothole"
              onClick={() => onSelectIssue('CC-10482')}
              className="absolute bottom-[20%] right-[32%] group cursor-pointer z-20"
            >
              <div className="w-9 h-9 bg-[#ba1a1a] text-white rounded-full shadow-lg flex items-center justify-center border-2 border-white group-hover:scale-110 transition-all">
                <AlertTriangle className="w-4 h-4" />
              </div>
              <div className="absolute w-2.5 h-2.5 bg-[#ba1a1a] rounded-full -bottom-1 left-1/2 -translate-x-1/2"></div>
              <div className="hidden group-hover:block absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-[#1a1b22] text-white text-[11px] px-2.5 py-1 rounded shadow-lg whitespace-nowrap z-40">
                Pothole CC-10482 (Main Rd)
              </div>
            </div>

            {/* Origin point pulsing */}
            <div className="absolute top-[42%] right-[32%] pointer-events-none">
              <div className="w-4 h-4 bg-[#00288e] rounded-full shadow-lg border-2 border-white relative z-10"></div>
              <div className="absolute inset-0 bg-[#00288e] rounded-full animate-ping opacity-60"></div>
            </div>

            {/* Bottom Explore label */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur-md px-5 py-2 rounded-full border border-[#c4c5d5] text-xs font-semibold text-[#1a1b22] shadow-md flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-[#00288e]" />
              <span>Explore Metropolis Neighborhood</span>
            </div>
          </div>

        </div>
      </section>

      {/* 3-Step Process Section ("Report it. Track it. Resolve it.") */}
      <section className="py-16 md:py-24 bg-[#fbf8ff]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16 max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1a1b22] mb-3 tracking-tight">
              Report it. Track it. Resolve it.
            </h2>
            <p className="text-base sm:text-lg text-[#444653] leading-relaxed">
              Full transparency from the moment you spot an issue to the moment it's fixed. We keep you updated every step of the way.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {/* Step 1 */}
            <div 
              onClick={() => onNavigate('report-wizard')}
              className="bg-white p-6 sm:p-8 rounded-2xl border border-[#c4c5d5] shadow-xs hover:shadow-md transition-all cursor-pointer group hover:-translate-y-1"
            >
              <div className="w-12 h-12 bg-[#dde1ff]/60 rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 group-hover:bg-[#00288e] group-hover:text-white transition-all text-[#00288e]">
                <Camera className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-[#1a1b22] mb-2">1. Report</h3>
              <p className="text-sm text-[#444653] leading-relaxed">
                Snap a photo, drop a pin, and select a category. Submitting a detailed report takes less than 30 seconds.
              </p>
            </div>

            {/* Step 2 */}
            <div 
              onClick={() => onNavigate('citizen-dashboard')}
              className="bg-white p-6 sm:p-8 rounded-2xl border border-[#c4c5d5] shadow-xs hover:shadow-md transition-all cursor-pointer group hover:-translate-y-1"
            >
              <div className="w-12 h-12 bg-[#ffdbce]/60 rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 group-hover:bg-[#872d00] group-hover:text-white transition-all text-[#872d00]">
                <TrendingUp className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-[#1a1b22] mb-2">2. Track</h3>
              <p className="text-sm text-[#444653] leading-relaxed">
                Receive automated updates as your issue moves from 'Reported' to 'Assigned' and 'In Progress' by city ops.
              </p>
            </div>

            {/* Step 3 */}
            <div 
              onClick={() => onSelectIssue('CC-10450')}
              className="bg-white p-6 sm:p-8 rounded-2xl border border-[#c4c5d5] shadow-xs hover:shadow-md transition-all cursor-pointer group hover:-translate-y-1"
            >
              <div className="w-12 h-12 bg-[#86f2e4]/50 rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 group-hover:bg-[#006a61] group-hover:text-white transition-all text-[#006a61]">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-[#1a1b22] mb-2">3. Resolve</h3>
              <p className="text-sm text-[#444653] leading-relaxed">
                Get notified when the work is done, complete with photo evidence of the repair. Rate the service to help us improve.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#f4f2fc] border-t border-[#c4c5d5] py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8 lg:gap-12">
          
          <div className="col-span-1 md:col-span-1">
            <a className="text-xl font-bold text-[#00288e] flex items-center gap-2 mb-3" href="#">
              <span className="material-symbols-outlined text-[#00288e]" data-weight="fill">location_city</span>
              CivicConnect
            </a>
            <p className="text-xs text-[#444653] leading-relaxed">
              Building transparent, responsive communities through modern civic technology.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-bold text-[#1a1b22] mb-3 uppercase tracking-wider">Platform</h4>
            <ul className="space-y-2 flex flex-col text-xs text-[#444653]">
              <li>
                <button onClick={() => onNavigate('landing')} className="hover:text-[#00288e] transition-colors text-left">
                  How It Works
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('citizen-dashboard')} className="hover:text-[#00288e] transition-colors text-left">
                  Explore Issues
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('municipal-ops')} className="hover:text-[#00288e] transition-colors text-left">
                  Impact Reports & Ops
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold text-[#1a1b22] mb-3 uppercase tracking-wider">Resources</h4>
            <ul className="space-y-2 flex flex-col text-xs text-[#444653]">
              <li>
                <button onClick={() => onNavigate('settings')} className="hover:text-[#00288e] transition-colors text-left">
                  Help Center
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('municipal-ops')} className="hover:text-[#00288e] transition-colors text-left">
                  For Municipalities
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('departments')} className="hover:text-[#00288e] transition-colors text-left">
                  City Departments
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold text-[#1a1b22] mb-3 uppercase tracking-wider">Legal</h4>
            <ul className="space-y-2 flex flex-col text-xs text-[#444653]">
              <li><a className="hover:text-[#00288e] transition-colors" href="#">Privacy Policy</a></li>
              <li><a className="hover:text-[#00288e] transition-colors" href="#">Terms of Service</a></li>
              <li><a className="hover:text-[#00288e] transition-colors" href="#">Cookie Policy</a></li>
            </ul>
          </div>

        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-6 border-t border-[#c4c5d5]/50 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-mono text-[#757684]">
          <p>© 2024 CivicConnect. All rights reserved.</p>
          <div className="flex gap-4">
            <button className="text-[#444653] hover:text-[#00288e] transition-colors"><Share2 className="w-4 h-4" /></button>
            <button className="text-[#444653] hover:text-[#00288e] transition-colors"><Mail className="w-4 h-4" /></button>
          </div>
        </div>
      </footer>
    </div>
  );
};
