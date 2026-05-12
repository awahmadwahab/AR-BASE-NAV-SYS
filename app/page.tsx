'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Download, 
  Map, 
  Navigation2, 
  Smartphone, 
  Route, 
  Menu, 
  X, 
  ArrowRight, 
  GraduationCap, 
  Users,
  User,
  Compass,
  Search,
  ChevronRight
} from 'lucide-react';
import Image from 'next/image';

export default function CampusARNavLanding() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  const features = [
    {
      title: "Markerless Indoor Navigation",
      description: "Navigate complex buildings without GPS, BLE beacons, or QR codes using advanced spatial feature tracking.",
      icon: <Navigation2 className="w-8 h-8 text-amber-500" />,
    },
    {
      title: "Outdoor GPS Routing",
      description: "Seamlessly transition to outdoor campus roads using integrated Mapbox routing and real-time positioning.",
      icon: <Map className="w-8 h-8 text-amber-500" />,
    },
    {
      title: "Real-Time AR Guidance",
      description: "Follow 3D directional arrows, route overlays, and virtual avatars directly projected on your camera feed.",
      icon: <Smartphone className="w-8 h-8 text-amber-500" />,
    },
    {
      title: "Optimized Pathfinding",
      description: "Get the absolute shortest route computed instantly using the robust A* finding algorithm.",
      icon: <Route className="w-8 h-8 text-amber-500" />,
    }
  ];

  const workflowSteps = [
    {
      step: 1,
      title: "Select Destination",
      description: "Open the app and search or select your destination (Classroom, Lab, Office, or Faculty room).",
    },
    {
      step: 2,
      title: "Context Detection",
      description: "The app seamlessly detects if you are indoors or outdoors automatically, adjusting its routing engine.",
    },
    {
      step: 3,
      title: "Follow the AR Path",
      description: "Follow the immersive AR arrows projected onto the real world until you reach your exact destination.",
    }
  ];

  const teamMembers = [
    { name: "Sheharyar Altaf", role: "Developer / Researcher" },
    { name: "Ali Haseeb", role: "Developer / Researcher" },
    { name: "Summaya Perveen", role: "Developer / Researcher" },
    { name: "Faryal Fida", role: "Developer / Researcher" },
  ];

  const DOWNLOAD_LINK = "https://drive.google.com/uc?export=download&id=1aYtJwmgnAWSuqQZrhMy6JR9wr28jgnaY";

  return (
    <div className="min-h-screen bg-[#001529] text-white font-sans selection:bg-[#FFD700] selection:text-[#001529] flex flex-col overflow-x-hidden">
      
      {/* 1. Sticky Header */}
      <header className="fixed top-0 left-0 right-0 z-50 h-16 bg-[#001529]/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
          <div className="flex justify-between items-center h-full">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-[#FFD700] rounded-lg flex items-center justify-center">
                <Compass className="w-5 h-5 text-[#001529]" />
              </div>
              <span className="text-xl font-bold tracking-tight uppercase">
                Campus <span className="text-[#FFD700]">AR</span> Nav
              </span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8 text-sm font-medium uppercase tracking-widest text-white/70">
              <a href="#features" className="hover:text-[#FFD700] transition-colors">Features</a>
              <a href="#workflow" className="hover:text-[#FFD700] transition-colors">Workflow</a>
              <a href="#team" className="hover:text-[#FFD700] transition-colors">Team</a>
            </nav>

            {/* Desktop CTA */}
            <div className="hidden md:flex items-center">
              <a 
                href={DOWNLOAD_LINK}
                download="Campus-AR-Nav.apk"
                className="bg-[#FFD700] text-[#001529] px-6 py-2 rounded font-bold text-xs uppercase tracking-widest hover:bg-white transition-colors"
              >
                Download App (APK)
              </a>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button onClick={toggleMenu} className="text-white/70 hover:text-white p-2">
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden bg-[#001529] border-b border-white/10 overflow-hidden"
            >
              <div className="px-4 py-4 space-y-3 flex flex-col text-sm font-medium uppercase tracking-widest text-white/70">
                <a href="#features" onClick={toggleMenu} className="block px-3 py-2 rounded-md hover:text-[#FFD700] hover:bg-white/5">Features</a>
                <a href="#workflow" onClick={toggleMenu} className="block px-3 py-2 rounded-md hover:text-[#FFD700] hover:bg-white/5">Workflow</a>
                <a href="#team" onClick={toggleMenu} className="block px-3 py-2 rounded-md hover:text-[#FFD700] hover:bg-white/5">Team</a>
                <a 
                  href={DOWNLOAD_LINK}
                  download="Campus-AR-Nav.apk"
                  className="mt-4 w-full bg-[#FFD700] text-[#001529] font-bold text-xs px-4 py-3 rounded text-center tracking-widest"
                >
                  Download App (APK)
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* 2. Hero Section */}
      <section className="relative flex-1 flex flex-col justify-center pt-32 pb-20 lg:pt-40 lg:pb-32 bg-gradient-to-br from-[#001529] via-[#002147] to-[#001529]">
        
        {/* Abstract Background pattern */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 right-0 w-[600px] h-[600px] bg-[#FFD700]/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Hero Text */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7 flex flex-col justify-center space-y-6 text-center lg:text-left"
            >
              <div>
                <span className="inline-block px-3 py-1 bg-[#FFD700]/10 text-[#FFD700] text-[10px] font-bold uppercase tracking-[0.2em] rounded-full border border-[#FFD700]/20 mb-6">
                  Next-Gen Navigation
                </span>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight mb-4">
                  Never Get Lost on <br className="hidden sm:block" />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-[#FFD700]">Campus Again.</span>
                </h1>
                <p className="text-white/60 text-lg max-w-xl mx-auto lg:mx-0">
                  A unified Augmented Reality navigation system guiding you from outdoor pathways straight to your classroom desk with centimeter-level precision.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-4 pt-4">
                <a 
                  href={DOWNLOAD_LINK}
                  download="Campus-AR-Nav.apk"
                  className="w-full sm:w-auto bg-white text-[#001529] px-8 py-4 rounded-xl font-bold text-sm uppercase tracking-wide hover:shadow-[0_0_20px_rgba(255,215,0,0.3)] transition-all flex items-center justify-center space-x-3"
                >
                  <Download className="w-5 h-5" />
                  <span>Download for Android</span>
                </a>
                <a 
                  href="#workflow"
                  className="w-full sm:w-auto bg-white/5 border border-white/10 text-white hover:bg-white/10 px-8 py-4 rounded-xl font-bold text-sm uppercase tracking-wide transition-all flex items-center justify-center"
                >
                  See How It Works
                </a>
              </div>
              <div className="text-white/40 text-xs font-mono uppercase tracking-tighter text-center lg:text-left mt-4 hidden sm:block">
                Build v1.0.4 | 60 MB ONLY
              </div>
            </motion.div>

            {/* Hero Device Mockup */}
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:col-span-5 relative flex items-center justify-center mt-10 lg:mt-0"
            >
              {/* Phone Mockup Container */}
              <div className="relative w-full max-w-[280px] aspect-[19.5/40] bg-black rounded-[3rem] border-8 border-white/10 shadow-2xl overflow-hidden flex flex-col items-center">
                
                {/* Background representation for mockup */}
                <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&q=80&w=400')" }}></div>
                
                <div className="absolute top-0 inset-x-0 h-[45%] flex items-center justify-center z-10 pointer-events-none">
                  <User className="w-32 h-32 text-slate-200 drop-shadow-[0_10px_10px_rgba(0,0,0,0.8)] fill-slate-300 translate-y-10" />
                  
                  {/* Floating labels in background like in the image */}
                  <div className="absolute right-4 top-1/4 bg-blue-900/80 border border-blue-500 text-[6px] text-white px-1 py-0.5 transform -rotate-6">G-03(Faculty Hall)</div>
                  <div className="absolute left-2 top-1/2 bg-blue-900/80 border border-blue-500 text-[5px] text-white px-1 py-0.5">Admin Office</div>
                  
                  {/* Right side navigation arrow */}
                  <div className="absolute right-0 top-1/2 p-2 bg-black/60 rounded-l-full border border-r-0 border-white/20">
                     <ChevronRight className="w-6 h-6 text-white transform rotate-180" />
                  </div>
                </div>

                <div className="absolute bottom-0 inset-x-0 bg-white z-20 flex flex-col pt-3 pb-6 h-[56%] shadow-[0_-10px_30px_rgba(0,0,0,0.5)]">
                  {/* Header */}
                  <div className="flex justify-between items-center px-4 mb-2">
                    <h3 className="text-[#f97316] font-bold text-lg tracking-tight">Destinations</h3>
                    <X className="w-6 h-6 text-slate-800" strokeWidth={1.5} />
                  </div>
                  
                  {/* Search Bar */}
                  <div className="px-3 mb-2">
                    <div className="flex items-center bg-white rounded-md px-2 py-2 border border-slate-300 shadow-sm">
                      <Search className="w-4 h-4 text-slate-400 mr-2 shrink-0" strokeWidth={2} />
                      <span className="text-slate-400 text-xs flex-1 text-left">Search destination</span>
                      <X className="w-4 h-4 text-slate-300 shrink-0" />
                    </div>
                  </div>

                  {/* List */}
                  <div className="flex-1 overflow-y-auto px-3 space-y-1.5 pb-2" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
                    {[
                      { name: "Admin_Office", dist: "15 m" },
                      { name: "Boys Wahroom F-11", dist: "15 m" },
                      { name: "Boys Washroom G-12", dist: "15 m" },
                      { name: "Department of Computer Science", dist: "15 m" },
                      { name: "Dr. Shahzad Office F-01", dist: "15 m" },
                      { name: "Dr. Umer Qasim's Office", dist: "15 m" },
                    ].map((item, i) => (
                      <div key={i} className="bg-[#303036] rounded-md px-4 py-3 flex justify-between items-center shadow-sm border border-[#3b3b44]">
                        <span className="text-white text-[12px] font-semibold truncate pr-2 tracking-wide font-sans">{item.name}</span>
                        <div className="flex items-center space-x-1.5 shrink-0">
                          <span className="text-[#f97316] text-[10px] font-bold">{item.dist}</span>
                          <ChevronRight className="w-4 h-4 text-white" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Simulated bottom home indicator */}
                <div className="absolute bottom-2 inset-x-0 mx-auto w-32 h-1 bg-black/20 rounded-full z-30" />
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 3. Key Features Section */}
      <section id="features" className="py-20 lg:py-28 bg-[#001F3F] border-t border-white/5">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-[10px] text-[#FFD700] font-bold uppercase tracking-widest mb-3">Capabilities</h2>
            <h3 className="text-3xl md:text-4xl font-extrabold text-white">Advanced Pathfinding Tech</h3>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, idx) => {
              // Creating a darker themed icon 
              const DarkIcon = () => {
                switch(idx) {
                  case 0: return <Navigation2 className="w-6 h-6" />;
                  case 1: return <Map className="w-6 h-6" />;
                  case 2: return <Smartphone className="w-6 h-6" />;
                  case 3: return <Route className="w-6 h-6" />;
                  default: return <Navigation2 className="w-6 h-6" />;
                }
              };

              return (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="bg-transparent border border-white/5 rounded-2xl p-8 hover:bg-[#FFD700]/5 hover:border-white/10 transition-all group flex flex-col"
                >
                  <div className="w-12 h-12 mb-6 rounded-lg bg-[#FFD700]/10 flex items-center justify-center text-[#FFD700] group-hover:scale-110 transition-transform">
                    <DarkIcon />
                  </div>
                  <h4 className="font-bold text-lg text-white mb-3 uppercase tracking-wide">{feature.title}</h4>
                  <p className="text-white/40 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </section>

      {/* 4. How It Works Section */}
      <section id="workflow" className="py-20 lg:py-28 bg-[#001529] border-t border-white/5">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-[10px] text-[#FFD700] font-bold uppercase tracking-widest mb-3">Workflow</h2>
            <h3 className="text-3xl md:text-4xl font-extrabold text-white">3 Steps to Your Destination</h3>
          </div>

          <div className="grid md:grid-cols-3 gap-10 md:gap-6 relative">
            <div className="hidden md:block absolute top-[25%] left-[20%] right-[20%] h-px bg-white/10 z-0 border-t border-dashed border-white/20" />
            
            {workflowSteps.map((step, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.2 }}
                className="relative z-10 flex flex-col items-center text-center px-4"
              >
                <div className="w-14 h-14 bg-[#001529] border border-[#FFD700]/30 text-[#FFD700] font-black text-xl rounded-full flex items-center justify-center shadow-[0_0_15px_rgba(255,215,0,0.15)] mb-6">
                  {step.step}
                 </div>
                <h4 className="font-bold text-lg text-white mb-3 uppercase tracking-wide">{step.title}</h4>
                <p className="text-white/40 text-sm leading-relaxed">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* 5. The Team Section */}
      <section id="team" className="py-20 lg:py-28 bg-[#001F3F] border-t border-white/5 relative overflow-hidden">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10"
        >
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="w-16 h-16 rounded-2xl bg-[#FFD700]/10 mx-auto flex items-center justify-center text-[#FFD700] mb-6">
               <GraduationCap className="w-8 h-8" />
            </div>
            <h2 className="text-[10px] text-[#FFD700] font-bold uppercase tracking-widest mb-3">
              Developed by Computer Science Session 2022-2026
            </h2>
            <h3 className="text-2xl md:text-3xl font-extrabold text-white tracking-wide uppercase">
              University of Engineering & Technology, Lahore
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {teamMembers.map((member, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="bg-[#001529]/50 border border-white/5 rounded-2xl p-6 flex flex-col items-center text-center hover:bg-[#FFD700]/5 transition-all group"
              >
                <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 mb-4 flex items-center justify-center text-white/40 group-hover:text-[#FFD700] transition-colors">
                   <User className="w-6 h-6" />
                </div>
                <h4 className="text-sm font-bold text-white mb-1 uppercase tracking-wide">{member.name}</h4>
                <p className="text-[10px] text-white/40 uppercase tracking-widest">{member.role}</p>
              </motion.div>
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-md mx-auto bg-[#001529] border border-[#FFD700]/20 rounded-2xl p-6 flex flex-col sm:flex-row items-center text-center sm:text-left gap-6 shadow-[0_0_20px_rgba(0,0,0,0.5)]"
          >
            <div className="w-16 h-16 rounded-xl bg-[#FFD700]/10 text-[#FFD700] flex shrink-0 items-center justify-center border border-[#FFD700]/30">
               <Users className="w-8 h-8" />
            </div>
            <div>
              <p className="text-[10px] text-[#FFD700] font-bold uppercase tracking-widest mb-1">Supervised By</p>
              <h4 className="text-xl font-bold text-white tracking-wide uppercase">Dr. Irfan Yousuf</h4>
              <p className="text-xs text-white/40 uppercase tracking-widest mt-1">Faculty CS Dept, UET Lahore New Campus</p>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* 6. Footer */}
      <footer className="h-24 md:h-16 bg-[#001529] px-6 lg:px-12 flex flex-col md:flex-row items-center justify-center md:justify-between border-t border-white/5 gap-2">
        <p className="text-[9px] text-white/30 uppercase tracking-[0.2em] text-center">
          Final Year Project Thesis - UET Lahore, Pakistan
        </p>
        <p className="text-[9px] text-white/30 uppercase tracking-[0.2em] text-center">
          &copy; {new Date().getFullYear()} Campus AR Nav &bull; All Rights Reserved
        </p>
      </footer>

    </div>
  );
}
