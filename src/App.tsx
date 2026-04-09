import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle, Zap, ShoppingBag, MapPin, Star, X, ArrowRight, Clock } from 'lucide-react';

const MENU_ITEMS = [
  { id: 'solo', name: 'The Solo (Piccolo)', price: 'R22.00', description: 'Perfect for a quick snack on the go.', icon: '🍔' },
  { id: 'daily', name: 'The Daily (Medio)', price: 'R24.00', description: 'Your everyday hunger crusher.', icon: '🍔🔥' },
  { id: 'bigboy', name: 'The Big Boy (Grande)', price: 'R30.00', description: 'For the serious appetite.', icon: '🍔👑' },
  { id: 'buzzs', name: 'Buzzs (Extra Grande)', price: 'R60.00', description: 'The ultimate Kotah experience. Share if you dare.', icon: '🍔🔥👑' },
];

export default function App() {
  const [showExitPopup, setShowExitPopup] = useState(false);
  const [isLoadshedding, setIsLoadshedding] = useState(false);

  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0) {
        setShowExitPopup(true);
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, []);

  const openWhatsApp = () => {
    window.open('https://wa.me/number?text=Hi+I+want+to+order+Kotah!🍗', '_blank');
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Loadshedding Banner */}
      <div className={`py-2 px-4 text-center text-xs font-bold uppercase tracking-widest ${isLoadshedding ? 'bg-red-500 text-white' : 'bg-kotah-yellow text-kotah-dark'}`}>
        <div className="flex items-center justify-center gap-2">
          <Zap size={14} fill={isLoadshedding ? "white" : "currentColor"} />
          {isLoadshedding ? "Loadshedding Alert: Grill is offline for 2 hours! 🔥" : "Grill is HOT! Order now for 15-min delivery 🚀"}
          <button 
            onClick={() => setIsLoadshedding(!isLoadshedding)}
            className="ml-4 underline opacity-50 hover:opacity-100 transition-opacity"
          >
            Toggle Status
          </button>
        </div>
      </div>

      {/* Header */}
      <header className="border-b border-kotah-dark p-6 flex justify-between items-center sticky top-0 bg-white z-40">
        <h1 className="font-display text-4xl tracking-tighter text-kotah-orange">BUYKOTAH!</h1>
        <nav className="hidden md:flex gap-8 font-bold uppercase text-sm">
          <a href="#menu" className="hover:text-kotah-orange transition-colors">Menu</a>
          <a href="#deals" className="hover:text-kotah-orange transition-colors">Deals</a>
          <a href="#track" className="hover:text-kotah-orange transition-colors">Track</a>
        </nav>
        <button 
          onClick={openWhatsApp}
          className="bg-kotah-dark text-white px-6 py-2 rounded-full font-bold text-sm flex items-center gap-2 hover:bg-kotah-orange transition-all active:scale-95"
        >
          <MessageCircle size={18} />
          ORDER NOW
        </button>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-kotah-dark">
        <div className="grid md:grid-template-columns-[1fr_1fr] min-h-[70vh]">
          <div className="p-8 md:p-16 flex flex-col justify-center border-r border-kotah-dark">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-kotah-orange font-bold uppercase tracking-widest text-sm mb-4 block">Dumelah! O a moheleile ha BuyKotah! 🍗🔥</span>
              <h2 className="font-display text-7xl md:text-9xl leading-[0.85] tracking-tighter mb-8">
                DON'T BROWSE.<br />
                <span className="text-kotah-orange underline decoration-kotah-dark underline-offset-8">JUST EAT.</span>
              </h2>
              <p className="text-xl max-w-md mb-10 text-gray-600 font-medium">
                South Africa's favorite street food, delivered to your door via WhatsApp. No apps, no data stress, just pure flavor.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={openWhatsApp}
                  className="bg-kotah-orange text-white px-10 py-5 rounded-2xl font-display text-3xl flex items-center justify-center gap-4 hover:bg-kotah-dark transition-all group"
                >
                  ORDER ON WHATSAPP
                  <ArrowRight className="group-hover:translate-x-2 transition-transform" />
                </button>
              </div>
            </motion.div>
          </div>
          <div className="relative bg-kotah-yellow min-h-[400px] md:min-h-0">
            <img 
              src="https://picsum.photos/seed/kotah/1200/1200" 
              alt="Delicious Kotah" 
              className="absolute inset-0 w-full h-full object-cover mix-blend-multiply opacity-80"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div 
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="bg-white p-8 rounded-3xl shadow-2xl border-4 border-kotah-dark transform -rotate-3"
              >
                <div className="flex items-center gap-2 mb-2">
                  {[...Array(5)].map((_, i) => <Star key={i} size={20} fill="#FFB800" color="#FFB800" />)}
                </div>
                <p className="font-bold text-2xl italic">"The Daily hits different! 🤤"</p>
                <p className="text-sm text-gray-500 mt-2">— Tshepo from Soweto</p>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Marquee */}
        <div className="bg-kotah-dark text-white py-4 overflow-hidden whitespace-nowrap border-t border-kotah-dark">
          <div className="flex animate-marquee">
            {[...Array(10)].map((_, i) => (
              <span key={i} className="font-display text-4xl mx-8 flex items-center gap-4">
                KOTAH VIBES <Zap fill="white" size={24} /> 
                STREET PROFESSIONAL <Zap fill="white" size={24} /> 
                NO DATA NEEDED <Zap fill="white" size={24} />
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="p-8 md:p-24 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div>
              <h2 className="font-display text-6xl md:text-8xl tracking-tighter mb-4">THE LINEUP</h2>
              <p className="text-xl text-gray-500 font-medium">Sharp! Kgetha size retlao thusa:</p>
            </div>
            <div className="flex gap-4">
              <div className="bg-white p-4 rounded-2xl border border-gray-200 flex items-center gap-4 shadow-sm">
                <div className="bg-green-100 p-3 rounded-xl text-green-600">
                  <Clock size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase">Wait Time</p>
                  <p className="font-bold">15-20 MINS</p>
                </div>
              </div>
              <div className="bg-white p-4 rounded-2xl border border-gray-200 flex items-center gap-4 shadow-sm">
                <div className="bg-orange-100 p-3 rounded-xl text-orange-600">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase">Delivery</p>
                  <p className="font-bold">R8 FLAT RATE</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {MENU_ITEMS.map((item, idx) => (
              <motion.div 
                key={item.id}
                whileHover={{ y: -10 }}
                className="bg-white border-2 border-kotah-dark p-8 rounded-3xl relative overflow-hidden group"
              >
                <div className="text-6xl mb-6">{item.icon}</div>
                <h3 className="font-display text-3xl mb-2">{item.name}</h3>
                <p className="text-gray-500 text-sm mb-6 h-10">{item.description}</p>
                <div className="flex justify-between items-center">
                  <span className="font-display text-4xl text-kotah-orange">{item.price}</span>
                  <button 
                    onClick={openWhatsApp}
                    className="bg-kotah-dark text-white w-12 h-12 rounded-full flex items-center justify-center hover:bg-kotah-orange transition-colors"
                  >
                    <ShoppingBag size={20} />
                  </button>
                </div>
                <div className="absolute top-0 right-0 bg-kotah-yellow px-4 py-1 font-bold text-xs border-b border-l border-kotah-dark">
                  #{idx + 1}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Upsell / Deals Section */}
      <section id="deals" className="bg-kotah-orange p-8 md:p-24 text-white overflow-hidden relative">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="font-display text-6xl md:text-8xl leading-none mb-8">THE PROFIT BOOSTER 🚀</h2>
            <p className="text-2xl mb-10 font-medium opacity-90">
              Nice choice! 😍 Want to make it a full vibe? Add a side for less when you order on WhatsApp.
            </p>
            <div className="space-y-4">
              <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20 flex justify-between items-center">
                <div className="flex items-center gap-4">
                  <span className="text-4xl">🥤</span>
                  <div>
                    <p className="font-bold text-xl">Soda-T Bundle</p>
                    <p className="text-sm opacity-70">Save R3.00 on any combo</p>
                  </div>
                </div>
                <span className="font-display text-3xl">FREE*</span>
              </div>
              <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20 flex justify-between items-center">
                <div className="flex items-center gap-4">
                  <span className="text-4xl">🍟</span>
                  <div>
                    <p className="font-bold text-xl">Extra Chips</p>
                    <p className="text-sm opacity-70">The Soweto Special</p>
                  </div>
                </div>
                <span className="font-display text-3xl">R5.00</span>
              </div>
            </div>
          </div>
          <div className="relative">
             <div className="aspect-square bg-white/20 rounded-full absolute inset-0 animate-pulse" />
             <div className="relative z-10 transform rotate-6">
                <div className="bg-white text-kotah-dark p-12 rounded-[40px] shadow-2xl border-8 border-kotah-dark">
                  <div className="flex justify-between items-start mb-8">
                    <h4 className="font-display text-5xl">DAILY DEAL</h4>
                    <span className="bg-red-500 text-white px-4 py-1 rounded-full font-bold text-sm animate-bounce">HOT!</span>
                  </div>
                  <p className="text-4xl font-bold mb-4">The Daily + Soda-T</p>
                  <p className="text-gray-500 mb-8">The ultimate lunch break combo. No stress, just flavor.</p>
                  <div className="flex items-baseline gap-2 mb-8">
                    <span className="text-6xl font-display text-kotah-orange">R30</span>
                    <span className="text-2xl line-through text-gray-300">R37</span>
                  </div>
                  <button 
                    onClick={openWhatsApp}
                    className="w-full bg-kotah-dark text-white py-6 rounded-2xl font-display text-3xl hover:bg-kotah-orange transition-all"
                  >
                    CLAIM ON WHATSAPP
                  </button>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* How it Works / WhatsApp Flow */}
      <section className="p-8 md:p-24 bg-white border-t border-kotah-dark">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display text-6xl md:text-8xl tracking-tighter mb-4">THE CONVERSATION</h2>
            <p className="text-xl text-gray-500 font-medium max-w-2xl mx-auto">
              We bypass data costs and friction. No apps, no PDFs, no carousels. Just a simple chat.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {/* Step 1 */}
            <div className="relative">
              <div className="bg-gray-100 p-8 rounded-[40px] border-2 border-kotah-dark h-full">
                <div className="bg-kotah-orange text-white w-12 h-12 rounded-full flex items-center justify-center font-display text-2xl mb-6">01</div>
                <h3 className="font-display text-3xl mb-4 uppercase">The Greeting</h3>
                <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-sm mb-4">
                  <p className="text-sm italic">"Dumelah! O a moheleile ha BuyKotah! 🍗🔥 What’s the move today?"</p>
                </div>
                <div className="flex flex-col gap-2">
                  <div className="bg-kotah-dark text-white p-3 rounded-xl text-center text-xs font-bold">ORDER NOW 🍔</div>
                  <div className="bg-gray-200 text-gray-600 p-3 rounded-xl text-center text-xs font-bold">VIEW DEALS 🤑</div>
                </div>
              </div>
              <ArrowRight className="hidden md:block absolute -right-6 top-1/2 -translate-y-1/2 text-kotah-orange" size={32} />
            </div>

            {/* Step 2 */}
            <div className="relative">
              <div className="bg-gray-100 p-8 rounded-[40px] border-2 border-kotah-dark h-full">
                <div className="bg-kotah-orange text-white w-12 h-12 rounded-full flex items-center justify-center font-display text-2xl mb-6">02</div>
                <h3 className="font-display text-3xl mb-4 uppercase">List Ordering</h3>
                <p className="text-sm text-gray-500 mb-6">We avoid heavy carousels. Choose your size from a clean list message.</p>
                <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
                  <div className="p-4 border-b border-gray-100 bg-gray-50 font-bold text-xs">SELECT SIZE</div>
                  <div className="p-4 border-b border-gray-100 text-sm hover:bg-kotah-orange/10 cursor-pointer">The Solo (Piccolo) - R22</div>
                  <div className="p-4 border-b border-gray-100 text-sm hover:bg-kotah-orange/10 cursor-pointer font-bold">The Daily (Medio) - R24</div>
                  <div className="p-4 text-sm hover:bg-kotah-orange/10 cursor-pointer">The Big Boy (Grande) - R30</div>
                </div>
              </div>
              <ArrowRight className="hidden md:block absolute -right-6 top-1/2 -translate-y-1/2 text-kotah-orange" size={32} />
            </div>

            {/* Step 3 */}
            <div className="relative">
              <div className="bg-gray-100 p-8 rounded-[40px] border-2 border-kotah-dark h-full">
                <div className="bg-kotah-orange text-white w-12 h-12 rounded-full flex items-center justify-center font-display text-2xl mb-6">03</div>
                <h3 className="font-display text-3xl mb-4 uppercase">Smart Upsell</h3>
                <p className="text-sm text-gray-500 mb-6">Triggered immediately. Add a side for less and confirm your spot.</p>
                <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-sm mb-4">
                  <p className="text-sm italic">"Nice choice! 😍 Want to make it a full vibe? Add a Soda-T for less:"</p>
                </div>
                <div className="flex flex-col gap-2">
                  <div className="bg-kotah-orange text-white p-3 rounded-xl text-center text-xs font-bold">ADD SODA-T (SAVE R3) 🥤</div>
                  <div className="bg-white border border-kotah-dark text-kotah-dark p-3 rounded-xl text-center text-xs font-bold">NO THANKS</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-kotah-dark text-white p-12 md:p-24">
        <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-12">
          <div className="col-span-2">
            <h2 className="font-display text-6xl mb-6">BUYKOTAH!</h2>
            <p className="text-xl opacity-60 max-w-md mb-8">
              Transforming street food into a frictionless commerce powerhouse. 
              Proudly South African. 🇿🇦
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-kotah-dark transition-all">FB</a>
              <a href="#" className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-kotah-dark transition-all">IG</a>
              <a href="#" className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-kotah-dark transition-all">WA</a>
            </div>
          </div>
          <div>
            <h4 className="font-bold uppercase tracking-widest text-sm mb-6 opacity-40">Quick Links</h4>
            <ul className="space-y-4 font-bold">
              <li><a href="#" className="hover:text-kotah-orange transition-colors">Our Story</a></li>
              <li><a href="#" className="hover:text-kotah-orange transition-colors">Locations</a></li>
              <li><a href="#" className="hover:text-kotah-orange transition-colors">Franchise</a></li>
              <li><a href="#" className="hover:text-kotah-orange transition-colors">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold uppercase tracking-widest text-sm mb-6 opacity-40">Legal</h4>
            <ul className="space-y-4 font-bold">
              <li><a href="#" className="hover:text-kotah-orange transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-kotah-orange transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-kotah-orange transition-colors">Refund Policy</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-6xl mx-auto mt-24 pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-8 text-sm opacity-40">
          <p>© 2026 BuyKotah! All rights reserved.</p>
          <p>Made with ❤️ in Johannesburg</p>
        </div>
      </footer>

      {/* Exit Intent Popup */}
      <AnimatePresence>
        {showExitPopup && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-kotah-dark/80 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white max-w-lg w-full rounded-[40px] overflow-hidden shadow-2xl relative border-8 border-kotah-orange"
            >
              <button 
                onClick={() => setShowExitPopup(false)}
                className="absolute top-6 right-6 text-gray-400 hover:text-kotah-dark transition-colors"
              >
                <X size={32} />
              </button>
              <div className="p-12 text-center">
                <span className="text-6xl mb-6 block">🍗</span>
                <h2 className="font-display text-5xl mb-4 leading-none">DON'T BROWSE.<br /><span className="text-kotah-orange">JUST EAT.</span></h2>
                <p className="text-xl text-gray-500 mb-10 font-medium">
                  Order via WhatsApp in 30 seconds. No login, no apps, no stress.
                </p>
                <button 
                  onClick={() => {
                    openWhatsApp();
                    setShowExitPopup(false);
                  }}
                  className="w-full bg-kotah-orange text-white py-6 rounded-2xl font-display text-3xl hover:bg-kotah-dark transition-all flex items-center justify-center gap-4"
                >
                  CHAT & ORDER NOW
                  <ArrowRight />
                </button>
                <button 
                  onClick={() => setShowExitPopup(false)}
                  className="mt-6 text-sm font-bold uppercase tracking-widest text-gray-400 hover:text-kotah-dark transition-colors"
                >
                  Maybe later, I'm not hungry yet
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
