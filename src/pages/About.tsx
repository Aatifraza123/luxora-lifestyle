import { Link } from "react-router-dom";
import { Star, Heart, Leaf, ShieldCheck, Play, Award } from "lucide-react";
import { motion } from "framer-motion";

// --- Mock Components for Preview ---
const Layout = ({ children }) => <div className="font-sans antialiased text-slate-900 bg-white">{children}</div>;
const Button = ({ children, className, variant = "dark", ...props }) => {
  const baseStyle = "inline-flex items-center justify-center px-8 py-4 text-xs font-bold tracking-[0.2em] transition-all uppercase duration-300";
  const variants = {
    dark: "bg-black text-white hover:bg-[#D4AF37] hover:text-black",
    outline: "bg-transparent border border-black text-black hover:bg-black hover:text-white"
  };
  return (
    <button className={`${baseStyle} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};

// --- Assets & Data ---
const ASSETS = {
  hero: "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2070&auto=format&fit=crop",
  founder: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&q=80",
  craft: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80",
  atelier: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1600&q=80", // New image for process
};

const values = [
  { icon: <Star className="w-5 h-5" />, title: "Timeless Design", description: "Pieces that transcend seasons, designed to be cherished for years." },
  { icon: <ShieldCheck className="w-5 h-5" />, title: "Quality First", description: "Every material carefully sourced. Investing in fewer, better things." },
  { icon: <Leaf className="w-5 h-5" />, title: "Sustainable", description: "Ethical sourcing and minimal packaging guide every decision." },
  { icon: <Heart className="w-5 h-5" />, title: "Curation", description: "Selected to enhance your daily life, never to clutter it." },
];

const timeline = [
  { year: "2018", title: "The Inception", desc: "Luxora is founded in a small studio in Barcelona." },
  { year: "2020", title: "Global Expansion", desc: "Launched international shipping to 15 countries." },
  { year: "2022", title: "Sustainable Shift", desc: "Transitioned to 100% eco-friendly packaging." },
  { year: "2024", title: "The Flagship", desc: "Opening our first physical boutique in Milan." },
];

const About = () => {
  return (
    <Layout>
      
      {/* 1. HERO SECTION (Increased Height to 100vh) */}
      <section className="relative h-[100vh] min-h-[750px] overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0">
          <motion.img
            initial={{ scale: 1.15 }}
            animate={{ scale: 1 }}
            transition={{ duration: 2.5, ease: "easeOut" }}
            src={ASSETS.hero}
            alt="The Luxora Vision"
            className="w-full h-full object-cover align-bottom" // Ensure alignment is good
          />
          {/* Enhanced Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60" />
        </div>
        
        <div className="relative z-10 text-center px-6 mt-20">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            <div className="flex justify-center mb-6">
               <span className="text-white/80 font-bold tracking-[0.4em] uppercase text-[10px] border-y border-white/20 py-2">
                 Est. MMXVIII • Europe
               </span>
            </div>
            <h1 className="font-serif text-6xl md:text-9xl text-white mb-6 leading-[0.9]">
              The Luxora <br />
              <span className="italic font-light text-[#f0f0f0] opacity-90">Vision</span>
            </h1>
            <p className="text-white/90 max-w-lg mx-auto text-lg md:text-xl font-light tracking-wide leading-relaxed">
              Crafting a lifestyle where elegance meets intention.
            </p>
          </motion.div>
        </div>
        
        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          transition={{ delay: 1.5 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white flex flex-col items-center gap-2"
        >
          <span className="text-[10px] uppercase tracking-widest opacity-70">Scroll</span>
          <div className="w-[1px] h-12 bg-white/30"></div>
        </motion.div>
      </section>

      {/* 2. PRESS TICKER (New) */}
      <div className="border-b border-gray-100 bg-white py-10 overflow-hidden">
        <div className="container mx-auto px-6">
           <p className="text-center text-[10px] uppercase tracking-[0.3em] text-gray-400 mb-6">Featured In</p>
           <div className="flex justify-between items-center opacity-40 grayscale hover:grayscale-0 transition-all duration-500 gap-8 flex-wrap md:flex-nowrap px-4">
              {["VOGUE", "ELLE", "ARCHITECTURAL DIGEST", "HARPER'S BAZAAR", "GQ"].map((brand) => (
                <span key={brand} className="text-xl md:text-3xl font-serif font-bold mx-auto">{brand}</span>
              ))}
           </div>
        </div>
      </div>

      {/* 3. BRAND STORY */}
      <section className="py-32 bg-[#fff]">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="order-2 lg:order-1"
            >
              <div className="flex items-center gap-4 mb-6">
                <span className="h-[1px] w-12 bg-black"></span>
                <span className="text-gray-500 font-bold tracking-[0.2em] uppercase text-xs">Our Origins</span>
              </div>
              
              <h2 className="font-serif text-5xl md:text-6xl text-black mb-8 leading-[1.1]">
                Redefining Modern <br />
                <span className="italic text-[#D4AF37]">Elegance</span>
              </h2>
              
              <div className="space-y-6 text-gray-600 text-lg font-light leading-relaxed">
                <p>
                  Luxora Lifestyle was born from a simple belief: that the objects we surround ourselves with should bring joy, serve a purpose, and stand the test of time.
                </p>
                <p>
                  In a world of fast fashion, we chose a different path. We partner with artisans who share our commitment to quality, honoring traditional craftsmanship while embracing modern sensibilities.
                </p>
              </div>

              <div className="mt-10 pt-10">
                <Button variant="outline" className="" asChild>
                  <Link to="/manifesto">Read Our Manifesto</Link>
                </Button>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative order-1 lg:order-2"
            >
              <div className="aspect-[4/5] overflow-hidden relative z-10">
                <img src={ASSETS.craft} alt="Craftsmanship" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-12 -left-12 w-full h-full border border-gray-100 -z-0 hidden md:block" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. THE ATELIER / PROCESS (New Dark Section) */}
      <section className="py-32 bg-[#1a1a1a] text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
        <div className="container mx-auto px-6 max-w-7xl relative z-10">
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                 <img src={ASSETS.atelier} alt="Atelier" className="w-full rounded-sm shadow-2xl opacity-90 hover:opacity-100 transition-opacity duration-500"/>
              </div>
              <div>
                 <span className="text-[#D4AF37] font-bold tracking-[0.2em] uppercase text-xs mb-4 block">The Atelier</span>
                 <h2 className="font-serif text-4xl md:text-6xl mb-6">From Sketch <br/><span className="italic text-gray-400">to Soul.</span></h2>
                 <p className="text-gray-400 text-lg mb-8 font-light leading-relaxed">
                    Every Luxora piece begins in our Barcelona atelier. We reject mass production in favor of slow, deliberate creation. Watch how we bring raw materials to life.
                 </p>
                 <div className="flex items-center gap-4 cursor-pointer group">
                    <div className="w-12 h-12 rounded-full border border-white/30 flex items-center justify-center group-hover:bg-[#D4AF37] group-hover:border-[#D4AF37] group-hover:text-black transition-all">
                       <Play className="w-4 h-4 ml-1"/>
                    </div>
                    <span className="text-sm font-bold uppercase tracking-widest group-hover:text-[#D4AF37] transition-colors">Watch The Film</span>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* 5. VALUES GRID */}
      <section className="py-32 bg-[#F9F9F9]">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <span className="text-[#D4AF37] font-bold tracking-[0.2em] uppercase text-xs">Our Values</span>
            <h2 className="font-serif text-4xl md:text-5xl mt-4 text-black">What Guides Us</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-10 shadow-sm hover:shadow-xl transition-all duration-300 group hover:-translate-y-2"
              >
                <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center text-black mb-6 group-hover:bg-[#D4AF37] group-hover:text-white transition-colors">
                  {value.icon}
                </div>
                <h3 className="font-serif text-xl text-black mb-4">{value.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FOUNDER SECTION */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="bg-[#f4f4f4] p-8 md:p-20 relative overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
               <div className="relative">
                  <div className="aspect-[3/4] md:aspect-square overflow-hidden grayscale hover:grayscale-0 transition-all duration-700">
                     <img src={ASSETS.founder} alt="Elena Vasquez" className="w-full h-full object-cover" />
                  </div>
                  {/* Founder Signature (Fake) */}
                  <div className="absolute -bottom-6 -right-6 font-serif text-4xl text-[#D4AF37] rotate-[-10deg]">Elena V.</div>
               </div>
               <div>
                  <h3 className="text-gray-900 font-bold tracking-[0.2em] uppercase text-xs mb-6">Meet The Founder</h3>
                  <blockquote className="font-serif text-3xl md:text-4xl italic leading-relaxed mb-8 text-gray-800">
                    "I wanted to create a brand that felt like coming home—familiar, comforting, yet always inspiring."
                  </blockquote>
                  <p className="text-gray-600 leading-relaxed mb-8 font-light">
                    Elena Vasquez founded Luxora Lifestyle after a decade in the fashion industry. Drawing from her Spanish heritage, she envisioned a brand that celebrates the beauty of intentional living.
                  </p>
                  <div>
                    <p className="font-serif text-xl">Elena Vasquez</p>
                    <p className="text-sm text-gray-500 uppercase tracking-widest mt-1">Founder & Creative Director</p>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. LEGACY TIMELINE (New) */}
      <section className="py-32 bg-white border-t border-gray-100">
         <div className="container mx-auto px-6 max-w-4xl">
             <div className="text-center mb-16">
                <span className="text-[#D4AF37] font-bold tracking-[0.2em] uppercase text-xs">Milestones</span>
                <h2 className="font-serif text-4xl text-black mt-3">The Journey</h2>
             </div>
             
             <div className="relative border-l border-gray-200 ml-4 md:ml-0 md:pl-0 space-y-12">
                 {timeline.map((item, index) => (
                    <div key={index} className="relative pl-12 md:pl-0 md:grid md:grid-cols-2 md:gap-16 items-center group">
                       {/* Dot */}
                       <div className="absolute left-[-5px] top-1 md:left-1/2 md:-ml-[5px] w-[11px] h-[11px] rounded-full bg-white border-2 border-gray-300 group-hover:border-[#D4AF37] group-hover:scale-125 transition-all z-10"></div>
                       
                       {/* Year (Left side on desktop) */}
                       <div className={`md:text-right ${index % 2 === 0 ? 'md:order-1' : 'md:order-2 md:text-left'}`}>
                          <span className="text-6xl text-gray-100 font-bold absolute -top-4 -z-10 md:static md:text-gray-100 group-hover:text-[#D4AF37]/20 transition-colors">{item.year}</span>
                       </div>

                       {/* Content (Right side on desktop) */}
                       <div className={`${index % 2 === 0 ? 'md:order-2 text-left' : 'md:order-1 md:text-right'}`}>
                          <h3 className="font-serif text-2xl text-black mb-2">{item.title}</h3>
                          <p className="text-gray-500 text-sm font-light">{item.desc}</p>
                       </div>
                    </div>
                 ))}
             </div>
         </div>
      </section>

    </Layout>
  );
};

export default About;


