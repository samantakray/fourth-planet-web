import React, { useState, useEffect } from 'react';
import { Rocket, Globe, Users, Mail, MessageSquare, Gamepad2, Menu, X, ChevronRight, Twitter, Link as LinkIcon, Linkedin } from 'lucide-react';

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Handle scroll effect for navbar
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-orange-600 selection:text-white overflow-x-hidden">
      {/* Import Orbitron font for that sci-fi look */}
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;500;600;700;800;900&family=Inter:wght@300;400;500;600&display=swap');
          .font-orbitron { font-family: 'Orbitron', sans-serif; }
          .font-inter { font-family: 'Inter', sans-serif; }
          
          /* Custom subtle glow animation */
          @keyframes pulse-glow {
            0%, 100% { box-shadow: 0 0 20px rgba(234, 88, 12, 0.1); }
            50% { box-shadow: 0 0 40px rgba(234, 88, 12, 0.2); }
          }
          .glow-hover:hover {
            animation: pulse-glow 2s infinite;
          }
        `}
      </style>

      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-[#050505]/90 backdrop-blur-md border-b border-white/5 py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2 group cursor-pointer">
            <div className="relative">
              <div className="absolute inset-0 bg-orange-600 blur-lg opacity-20 group-hover:opacity-40 transition-opacity"></div>
              <Globe className="w-8 h-8 text-orange-600 relative z-10" />
            </div>
            <span className="font-orbitron font-bold text-xl tracking-wider">FOURTH PLANET</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {['Home', 'For Developers', 'About Us', 'Contact'].map((item) => (
              <a key={item} href="#" className="text-gray-400 hover:text-orange-500 transition-colors text-sm uppercase tracking-widest font-medium">
                {item}
              </a>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-white">
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-[#0a0a0a] border-b border-white/10 py-4 px-6 flex flex-col gap-4">
            {['Home', 'For Developers', 'About Us', 'Contact'].map((item) => (
              <a key={item} href="#" className="text-gray-300 hover:text-orange-500 py-2 block">
                {item}
              </a>
            ))}
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-orange-600/10 blur-[120px] rounded-full pointer-events-none"></div>
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="mb-8 flex justify-center">
             {/* Logo Placeholder - Using CSS to mimic the pixel planet */}
             <div className="w-24 h-24 rounded-full bg-gradient-to-br from-orange-600 to-red-900 shadow-[0_0_60px_rgba(234,88,12,0.3)] flex items-center justify-center mb-6">
                <Rocket className="w-12 h-12 text-white rotate-45" />
             </div>
          </div>
          
          <h1 className="font-orbitron text-5xl md:text-7xl font-black uppercase tracking-tight mb-6 leading-tight">
            Games from another <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-500">world.</span>
          </h1>
          
          <p className="font-inter text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            Fourth Planet publishes distinctive indie titles and helps them find their audience everywhere.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 px-8 rounded transition-all transform hover:scale-105 uppercase tracking-wider text-sm w-full sm:w-auto">
              Pitch Your Game
            </button>
            <button className="bg-transparent border border-white/20 hover:border-white text-white font-bold py-3 px-8 rounded transition-all uppercase tracking-wider text-sm w-full sm:w-auto">
              About Us
            </button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-[#080808] relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="font-orbitron text-3xl md:text-4xl font-bold mb-4 uppercase">Your launch begins here.</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">We help studios finish and release their games with the care they deserve.</p>
            <div className="w-2 h-2 bg-orange-600 rounded-full mx-auto mt-8"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-12 text-center">
            {[
              { icon: Rocket, title: "Funding for polish, porting, and localization" },
              { icon: Users, title: "Marketing and community support" },
              { icon: Globe, title: "Platform and distribution expertise" }
            ].map((feature, idx) => (
              <div key={idx} className="group p-6 rounded-2xl hover:bg-white/5 transition-colors">
                <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-orange-900/20 flex items-center justify-center border border-orange-600/20 group-hover:border-orange-600/50 transition-colors">
                  <feature.icon className="w-8 h-8 text-orange-600" />
                </div>
                <h3 className="font-orbitron text-lg font-bold uppercase leading-relaxed max-w-xs mx-auto">
                  {feature.title}
                </h3>
              </div>
            ))}
          </div>

          <div className="text-center mt-16">
            <p className="text-gray-500 text-sm mb-6 uppercase tracking-widest">You bring your vision. We take it to the world.</p>
            <button className="bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 px-8 rounded transition-all uppercase tracking-wider text-sm">
              Pitch Your Game
            </button>
          </div>
        </div>
      </section>

      {/* About/Team Section */}
      <section className="py-24 bg-black relative overflow-hidden">
        {/* Decorative dots */}
        <div className="absolute top-20 right-10 w-2 h-2 bg-white/10 rounded-full"></div>
        <div className="absolute bottom-40 left-20 w-3 h-3 bg-orange-600/20 rounded-full"></div>

        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-orbitron text-3xl md:text-5xl font-bold mb-6 uppercase">Why Fourth Planet?</h2>
            <p className="text-gray-400 max-w-3xl mx-auto text-lg leading-relaxed">
              The fourth planet is Mars. Once impossible. Now within reach. We like ideas that feel that way — unlikely, but inevitable.
            </p>
            <p className="text-gray-500 mt-4 text-sm uppercase tracking-widest">
              That's how we see our games: missions that deserve to go the distance.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Person A", role: "Strategy & Finance", icon: "$", color: "text-orange-500" },
              { name: "Person B", role: "Publishing & Ops", icon: "⚙️", color: "text-orange-400" },
              { name: "Person C", role: "Creative & Partnerships", icon: "🤝", color: "text-orange-600" }
            ].map((member, idx) => (
              <div key={idx} className="bg-[#0a0a0a] border border-white/5 p-10 rounded-lg text-center hover:border-orange-600/30 transition-all group">
                <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-white/5 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                  <span className={member.color}>{member.icon}</span>
                </div>
                <h3 className="font-orbitron text-xl font-bold mb-2 uppercase">{member.name}</h3>
                <p className="text-gray-500 text-sm uppercase tracking-wider">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reach Out Section */}
      <section className="py-24 bg-gradient-to-b from-[#050505] to-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-orbitron text-3xl md:text-5xl font-bold mb-4 uppercase">Reach Out.</h2>
            <p className="text-gray-400">Developers, press, partners — we'd love to hear from you.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                icon: Mail, 
                title: "Pitch your game", 
                desc: "Submit your project for publishing consideration",
                btn: "Get in Touch"
              },
              { 
                icon: MessageSquare, 
                title: "Press & Media", 
                desc: "Media inquiries and press requests",
                btn: "Media Kit"
              },
              { 
                icon: Users, 
                title: "Community", 
                desc: "Join our Discord and follow our socials",
                btn: "Join Discord"
              }
            ].map((item, idx) => (
              <div key={idx} className="bg-[#0a0a0a] border border-white/5 p-8 rounded-lg flex flex-col items-center text-center hover:border-white/20 transition-all">
                <div className="w-12 h-12 rounded-full border border-orange-600/30 flex items-center justify-center mb-6 text-orange-600">
                  <item.icon className="w-5 h-5" />
                </div>
                <h3 className="font-orbitron text-lg font-bold mb-3 uppercase">{item.title}</h3>
                <p className="text-gray-500 text-sm mb-8 h-10">{item.desc}</p>
                <button className="mt-auto border border-orange-600/50 text-orange-500 hover:bg-orange-600 hover:text-white px-6 py-2 rounded text-xs uppercase font-bold tracking-wider transition-all">
                  {item.btn}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-black border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 flex flex-col items-center">
          <div className="mb-8 flex flex-col items-center">
             <Rocket className="w-8 h-8 text-orange-600 mb-2" />
             <span className="font-orbitron font-bold text-sm tracking-widest text-gray-500">FOURTH PLANET</span>
          </div>
          
          <div className="flex gap-8 mb-8 flex-wrap justify-center">
            {['Home', 'For Developers', 'About Us', 'Contact'].map((item) => (
              <a key={item} href="#" className="text-gray-500 hover:text-white text-xs uppercase tracking-widest transition-colors">
                {item}
              </a>
            ))}
          </div>

          <div className="flex gap-6 mb-8">
            <a href="#" className="text-gray-600 hover:text-orange-500 transition-colors"><Twitter className="w-5 h-5" /></a>
            <a href="#" className="text-gray-600 hover:text-orange-500 transition-colors"><LinkIcon className="w-5 h-5" /></a>
            <a href="#" className="text-gray-600 hover:text-orange-500 transition-colors"><Linkedin className="w-5 h-5" /></a>
          </div>

          <p className="text-gray-700 text-xs">
            © 2025 Fourth Planet Games. Games from another world.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;