import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Gallery from './pages/Gallery';
import Timeline from './pages/Timeline';
import Team from './pages/Team';
import Contact from './pages/Contact';
import Admin from './pages/Admin';
import { logos } from './lib/logos';

export default function App() {

  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col relative overflow-hidden bg-brand-black">
        {/* Global Cinematic Earth Background (Blurred) */}
        <div className="fixed inset-0 w-full h-full z-[0] pointer-events-none">
          <img 
            src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2000&auto=format&fit=crop" 
            alt="Earth from space" 
            className="w-full h-full object-cover opacity-50 mix-blend-screen mix-blend-luminosity blur-md scale-110"
          />
          <div className="absolute inset-0 bg-[#0a0f1d]/70"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0a0f1d]/50 to-[#0a0f1d]"></div>
        </div>

        {/* Ambient light effects */}
        <div className="fixed top-0 left-1/4 w-[500px] h-[500px] bg-brand-cyan/20 rounded-full blur-[120px] z-[1] pointer-events-none mix-blend-screen" />
        <div className="fixed bottom-0 right-1/4 w-[600px] h-[600px] bg-brand-blue/80 rounded-full blur-[150px] z-[1] pointer-events-none mix-blend-screen" />
        <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-brand-green/10 rounded-full blur-[100px] z-[1] pointer-events-none mix-blend-screen" />
        
        <div className="relative z-[2] flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/timeline" element={<Timeline />} />
              <Route path="/team" element={<Team />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/admin" element={<Admin />} />
            </Routes>
          </main>
          
          {/* Extended Footer with Logos */}
          <footer className="border-t border-white/10 mt-auto bg-black/50 backdrop-blur-md pt-16 pb-8">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <img 
                  src={logos.ieee} 
                  alt="IEEE" 
                  className="h-7 md:h-9 object-contain" 
                  onError={(e) => e.currentTarget.style.display = 'none'} 
                />
                <div className="w-px h-8 bg-white/20 mx-1 md:mx-2"></div>
                <span className="font-display font-semibold text-xl text-white uppercase mt-0.5">
                  GRSS <span className="text-brand-cyan ml-1">UEMK SBC</span>
                </span>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed max-w-md">
                IEEE Geoscience and Remote Sensing Society (GRSS) Student Branch Chapter 
                at the University of Engineering & Management (UEM), Kolkata. 
                Focusing on exploring Earth through technology.
              </p>
            </div>
            
            <div>
              <h4 className="text-white font-medium mb-4 uppercase tracking-wider text-xs">Affiliations</h4>
              <ul className="space-y-3 text-sm text-slate-400">
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-brand-cyan"></div>
                  IEEE Kolkata Section
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-brand-green"></div>
                  IEM Kolkata
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-brand-cyan"></div>
                  UEM Kolkata
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-brand-green"></div>
                  IEEE Young Professionals
                </li>
              </ul>
            </div>
          </div>
          
          <div className="max-w-7xl mx-auto px-6 border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-slate-500 text-sm">
            <p>© {new Date().getFullYear()} IEEE GRSS UEMK SBC. All rights reserved.</p>
            <div className="flex items-center gap-6">
               <a href="/admin" className="hover:text-brand-cyan transition-colors">Admin Login</a>
            </div>
          </div>
        </footer>
        </div>
      </div>
    </BrowserRouter>
  );
}
