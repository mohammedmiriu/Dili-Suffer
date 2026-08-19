import React, { useState, useEffect } from 'react';
import { DlicomIdData, INITIAL_ID_DATA } from './types/idcard';
import { DlicomLogo } from './components/DlicomLogo';
import { TravelingLightsBackground } from './components/TravelingLightsBackground';
import { IdCardForm } from './components/IdCardForm';
import { IdCardDisplay } from './components/IdCardDisplay';
import { 
  ShieldCheck, 
  Sparkles, 
  ExternalLink, 
  Flame, 
  Layers, 
  CreditCard,
  CheckCircle2
} from 'lucide-react';

export default function App() {
  const [idData, setIdData] = useState<DlicomIdData>(INITIAL_ID_DATA);
  const [view, setView] = useState<'form' | 'card'>('form');

  // Parse URL query parameters on load (enables direct sharing of ID cards!)
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const name = params.get('name');
      const x = params.get('x');
      const followers = params.get('followers');
      const username = params.get('username');
      const role = params.get('role');
      const joined = params.get('joined');
      const id = params.get('id');

      if (name && username) {
        setIdData({
          discordName: name,
          xHandle: x || '@dlicom_member',
          followers: followers || '1K',
          discordUsername: username,
          discordRole: role || 'Core Contributor',
          dateJoined: joined || new Date().toISOString().split('T')[0],
          avatarType: 'mascot',
          cardId: id || `DLI-${Math.floor(1000 + Math.random() * 9000)}-CYB`,
          cardTheme: 'half-blue',
        });
        setView('card');
      }
    } catch (e) {
      console.error('URL parse error', e);
    }
  }, []);

  const handleFormSubmit = (data: DlicomIdData) => {
    setIdData(data);
    setView('card');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleEdit = () => {
    setView('form');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen bg-[#030a16] text-white flex flex-col justify-between overflow-x-hidden font-sans selection:bg-cyan-500 selection:text-black">
      {/* Traveling Blue and Light Blue Background Light Stream Animation */}
      <TravelingLightsBackground />

      {/* Main Content Container */}
      <div className="relative z-10 w-full max-w-5xl mx-auto px-4 py-8 sm:py-12 flex flex-col items-center">
        
        {/* WEBSITE HEADER: DLICOM LOGO & IDENTITY PORTAL TITLE */}
        <header className="flex flex-col items-center text-center mb-8 sm:mb-12">
          {/* Glowing Dlicom Logo */}
          <div className="relative mb-4 group cursor-pointer" onClick={() => setView('form')}>
            {/* Outer pulsating glow rings */}
            <div className="absolute -inset-4 bg-gradient-to-r from-sky-500 via-cyan-400 to-blue-600 rounded-3xl blur-xl opacity-60 group-hover:opacity-100 transition duration-500 animate-pulse" />
            <div className="relative rounded-2xl p-1 bg-slate-950/80 border border-sky-400/50 shadow-[0_0_30px_rgba(0,210,255,0.5)]">
              <DlicomLogo size={84} showGlow withContainer />
            </div>
          </div>

          {/* Title & Tagline */}
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-400/30 text-sky-300 text-xs font-semibold uppercase tracking-wider backdrop-blur-md">
              <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
              Official Dlicom Network
            </div>
            
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white uppercase drop-shadow-[0_0_20px_rgba(56,189,248,0.4)]">
              Dlicom Identity Card
            </h1>
            
            <p className="text-sm sm:text-base text-sky-200/80 max-w-md mx-auto leading-relaxed">
              Mint and verify your official Dlicom Community ID Pass. Featuring custom PFP photo upload, 3D holographic tilt, and HD export.
            </p>
          </div>

          {/* Navigation Pill (Form vs Card View) */}
          <div className="mt-6 flex items-center p-1 rounded-2xl bg-slate-900/80 border border-sky-500/30 backdrop-blur-md">
            <button
              onClick={() => setView('form')}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                view === 'form'
                  ? 'bg-gradient-to-r from-sky-500 to-blue-600 text-slate-950 shadow-[0_0_15px_rgba(56,189,248,0.5)]'
                  : 'text-sky-300 hover:text-white'
              }`}
            >
              <CreditCard className="w-3.5 h-3.5" />
              1. Enter Details
            </button>
            <button
              onClick={() => setView('card')}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                view === 'card'
                  ? 'bg-gradient-to-r from-sky-500 to-blue-600 text-slate-950 shadow-[0_0_15px_rgba(56,189,248,0.5)]'
                  : 'text-sky-300 hover:text-white'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              2. View ID Card
            </button>
          </div>
        </header>

        {/* MAIN BODY: SWITCH BETWEEN FORM & ID CARD */}
        <main className="w-full flex justify-center">
          {view === 'form' ? (
            <div className="w-full flex flex-col items-center gap-8">
              <IdCardForm initialData={idData} onSubmit={handleFormSubmit} />
            </div>
          ) : (
            <div className="w-full flex flex-col items-center gap-8">
              <IdCardDisplay data={idData} onEdit={handleEdit} />
            </div>
          )}
        </main>

        {/* COMMUNITY PERKS & FEATURE STRIP */}
        <section className="w-full max-w-4xl mt-16 pt-8 border-t border-sky-500/20 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 rounded-2xl bg-slate-900/60 border border-sky-500/20 backdrop-blur-md flex items-start gap-3.5">
            <div className="p-2.5 rounded-xl bg-sky-500/10 border border-sky-400/30 text-sky-300">
              <Sparkles className="w-5 h-5 text-cyan-400" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">3D Holographic Tilt</h4>
              <p className="text-xs text-sky-300/70 mt-0.5">
                Dynamic dual-tone half blue and light blue finish with interactive physics tilt.
              </p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900/60 border border-sky-500/20 backdrop-blur-md flex items-start gap-3.5">
            <div className="p-2.5 rounded-xl bg-sky-500/10 border border-sky-400/30 text-sky-300">
              <Flame className="w-5 h-5 text-sky-400" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">Dlicom Mascot Integration</h4>
              <p className="text-xs text-sky-300/70 mt-0.5">
                Official cyborg superhero mascot embedded directly onto each issued pass.
              </p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900/60 border border-sky-500/20 backdrop-blur-md flex items-start gap-3.5">
            <div className="p-2.5 rounded-xl bg-sky-500/10 border border-sky-400/30 text-sky-300">
              <Layers className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">Instant HD PNG Export</h4>
              <p className="text-xs text-sky-300/70 mt-0.5">
                Download crystal-clear 1200x750px cards ready for Discord & X banners.
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* FOOTER */}
      <footer className="relative z-10 w-full py-6 border-t border-sky-500/20 bg-slate-950/80 backdrop-blur-md text-center text-xs text-sky-400/70">
        <div className="max-w-5xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <DlicomLogo size={20} showGlow={false} />
            <span className="font-bold font-mono text-white">DLICOM ECOSYSTEM</span>
            <span>• Verified Identity Pass</span>
          </div>
          <div>
            <span>Powered by Dlicom Community Protocol © 2024–2026</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
