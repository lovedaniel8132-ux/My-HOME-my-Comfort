import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShoppingBag, 
  Menu, 
  X, 
  Star, 
  Leaf, 
  Package, 
  Truck, 
  ShieldCheck, 
  ArrowRight,
  Instagram,
  Facebook,
  Twitter,
  ChevronRight,
  CheckCircle2,
  Clock,
  Mail,
  Heart
} from 'lucide-react';

interface Product {
  id: number;
  title: string;
  price: string;
  rating: number;
  image: string;
  badge?: string;
  benefit: string;
  description: string;
}

// --- Components ---

const QuickViewModal = ({ product, isOpen, onClose, onAddToCart }: { product: Product | null, isOpen: boolean, onClose: () => void, onAddToCart: () => void }) => {
  return (
    <AnimatePresence>
      {isOpen && product && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div 
            initial={{ scale: 0.9, y: 20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.9, y: 20, opacity: 0 }}
            className="bg-white rounded-[2.5rem] w-full max-w-4xl overflow-hidden shadow-2xl relative flex flex-col md:flex-row"
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              onClick={onClose}
              className="absolute top-6 right-6 p-2 rounded-full bg-slate-100 hover:bg-slate-200 transition-colors z-20"
            >
              <X className="w-5 h-5 text-slate-800" />
            </button>

            {/* Product Image Area */}
            <div className="w-full md:w-1/2 bg-brand-secondary p-8 flex items-center justify-center relative group">
              <img 
                src={product.image} 
                alt={product.title} 
                className="w-full h-full object-contain max-h-[400px] transition-transform duration-700 group-hover:scale-105" 
              />
              {product.badge && (
                <span className="absolute top-8 left-8 bg-brand-accent text-white text-[10px] font-black px-3 py-1.5 rounded-lg uppercase tracking-[0.2em]">
                  {product.badge}
                </span>
              )}
            </div>

            {/* Product Info Area */}
            <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col">
              <div className="mb-auto">
                <div className="flex items-center gap-1 mb-4 text-brand-accent">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-current' : 'text-slate-200 fill-slate-200'}`} />
                  ))}
                  <span className="text-xs font-bold text-slate-400 ml-2">(4.9/5 from 1,240 reviews)</span>
                </div>
                
                <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-4 tracking-tight leading-tight">
                  {product.title}
                </h2>
                
                <div className="flex items-baseline gap-4 mb-6">
                  <span className="text-3xl font-display font-black text-brand-primary">{product.price}</span>
                  <span className="text-sm font-bold text-green-600 bg-green-50 px-3 py-1 rounded-full uppercase tracking-tighter">In Stock</span>
                </div>

                <p className="text-brand-muted text-lg leading-relaxed mb-8">
                  {product.description}
                </p>

                <div className="space-y-4 mb-8">
                  <div className="flex items-center gap-3 text-slate-600">
                    <Leaf className="w-5 h-5 text-brand-primary" />
                    <span className="text-sm font-medium">100% Plant-Based & Biodegradable</span>
                  </div>
                  <div className="flex items-center gap-3 text-slate-600">
                    <ShieldCheck className="w-5 h-5 text-brand-primary" />
                    <span className="text-sm font-medium">Safe for Infants and Pets</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4">
                <button 
                  onClick={() => {
                    onAddToCart();
                    onClose();
                  }}
                  className="w-full bg-brand-primary text-white py-5 rounded-2xl font-bold text-lg shadow-xl shadow-brand-primary/20 hover:shadow-2xl hover:bg-brand-primary/95 transition-all active:scale-[0.98] flex items-center justify-center gap-3"
                >
                  <ShoppingBag className="w-6 h-6" />
                  Add to Cart
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const Navbar = ({ cartCount }: { cartCount: number }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-brand-primary rounded-full flex items-center justify-center text-white font-display font-bold text-xl">P</div>
          <span className="font-display font-bold text-2xl tracking-tighter text-brand-primary uppercase">PURENEST</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8 font-medium">
          <a href="#products" className="hover:text-brand-primary transition-colors">Shop</a>
          <a href="#about" className="hover:text-brand-primary transition-colors">Our Mission</a>
          <a href="#how-it-works" className="hover:text-brand-primary transition-colors">How it Works</a>
          <a href="#reviews" className="hover:text-brand-primary transition-colors">Reviews</a>
        </div>

        <div className="flex items-center gap-4">
          <button className="relative p-2 hover:bg-brand-secondary rounded-full transition-colors">
            <ShoppingBag className="w-6 h-6 text-brand-primary" />
            {cartCount > 0 && (
              <span className="absolute top-0 right-0 bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full ring-2 ring-white">
                {cartCount}
              </span>
            )}
          </button>
          <button 
            className="md:hidden p-2 hover:bg-brand-secondary rounded-full transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
          <button className="hidden md:block bg-brand-primary text-white px-6 py-2.5 rounded-full font-medium hover:opacity-90 transition-opacity shadow-lg shadow-brand-primary/20">
            Shop Now
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-brand-accent overflow-hidden"
          >
            <div className="px-4 py-6 flex flex-col gap-4 font-medium text-lg">
              <a href="#products" onClick={() => setMobileMenuOpen(false)}>Shop All</a>
              <a href="#about" onClick={() => setMobileMenuOpen(false)}>Our Mission</a>
              <a href="#how-it-works" onClick={() => setMobileMenuOpen(false)}>How it Works</a>
              <a href="#reviews" onClick={() => setMobileMenuOpen(false)}>Reviews</a>
              <hr className="border-brand-accent" />
              <button className="w-full bg-brand-primary text-white py-4 rounded-xl font-bold">
                Go to Shop
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const TrustBar = () => {
  const items = [
    { icon: <Leaf className="w-5 h-5" />, text: "100% Natural Ingredients" },
    { icon: <Package className="w-5 h-5" />, text: "Eco-Friendly Packaging" },
    { icon: <Heart className="w-5 h-5" />, text: "Cruelty-Free" },
    { icon: <Truck className="w-5 h-5" />, text: "Fast Delivery" }
  ];

  return (
    <div className="bg-white border-y border-brand-accent/20 py-6 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-wrap md:flex-nowrap justify-center md:justify-between items-center gap-6 md:gap-4">
          {items.map((item, i) => (
            <div key={i} className="flex items-center gap-2 whitespace-nowrap bg-brand-primary/5 px-4 py-2 rounded-full border border-brand-primary/10">
              <span className="text-brand-primary">{item.icon}</span>
              <span className="text-[10px] font-bold tracking-widest uppercase text-brand-primary">{item.text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

function ProductCard({ 
  id, 
  title, 
  price, 
  rating, 
  image, 
  badge, 
  benefit, 
  onAddToCart,
  onQuickView
}: { 
  key?: React.Key;
  id: number; 
  title: string; 
  price: string; 
  rating: number; 
  image: string; 
  badge?: string; 
  benefit: string;
  onAddToCart: () => void;
  onQuickView: () => void;
}) {
  return (
    <motion.div 
      whileHover={{ y: -4 }}
      className="bg-[#FAF9F6] rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all border border-brand-accent/20 flex flex-col group p-4"
      id={`product-${id}`}
    >
      <div className="relative aspect-square overflow-hidden rounded-xl bg-white">
        {badge && (
          <span className="absolute top-3 right-3 z-10 bg-brand-accent text-white text-[9px] font-black px-2.5 py-1 rounded-md uppercase tracking-widest">
            {badge}
          </span>
        )}
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-contain p-4 transition-transform duration-700 group-hover:scale-110" 
        />
        
        {/* Quick View Button Overlay */}
        <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <button 
            onClick={(e) => {
              e.preventDefault();
              onQuickView();
            }}
            className="bg-white text-brand-primary px-5 py-2.5 rounded-full font-bold text-xs uppercase tracking-widest shadow-xl transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 hover:bg-brand-primary hover:text-white"
          >
            Quick View
          </button>
        </div>
      </div>
      
      <div className="pt-4 flex-1 flex flex-col">
        <h3 className="font-display font-bold text-base text-slate-800 leading-tight mb-1">{title}</h3>
        <p className="text-brand-muted text-[12px] mb-3 flex-1">{benefit}</p>
        
        <div className="flex items-center gap-1 mb-4 text-brand-accent">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className={`w-3 h-3 ${i < Math.floor(rating) ? 'fill-current' : 'text-slate-200 fill-slate-200'}`} />
          ))}
          <span className="text-[11px] font-bold text-slate-400 ml-1">({rating})</span>
        </div>

        <div className="flex items-center justify-between mt-auto">
          <span className="font-display font-bold text-lg text-slate-900">{price}</span>
          <button 
            onClick={(e) => {
              e.preventDefault();
              onAddToCart();
            }}
            className="w-10 h-10 bg-brand-primary text-white rounded-full flex items-center justify-center shadow-lg shadow-brand-primary/20 hover:scale-105 active:scale-95 transition-all"
          >
            <ShoppingBag className="w-5 h-5" />
          </button>
        </div>
        <span className="text-brand-urgency text-[10px] font-bold mt-3 border-t border-brand-accent/10 pt-2 block uppercase tracking-tighter">Only 12 left in stock</span>
      </div>
    </motion.div>
  );
}

const Bestsellers = ({ addToCart, onQuickView }: { addToCart: () => void, onQuickView: (product: Product) => void }) => {
  const products: Product[] = [
    {
      id: 1,
      title: "Citrus Bliss Multi-Surface",
      price: "$14.00",
      rating: 4.8,
      benefit: "Powerful grease-cutting action with organic essential oils.",
      image: "https://placehold.co/600x750/f5f5f0/5B6D4A?text=Multi-Surface+Cleaner",
      badge: "Bestseller",
      description: "Our signature multi-surface cleaner uses cold-pressed citrus oils to cut through even the toughest kitchen grease without leaving any streaks or chemical residue. Safe for marble, wood, and all high-touch surfaces."
    },
    {
      id: 2,
      title: "Lavender Dream Laundry",
      price: "$22.00",
      rating: 4.9,
      benefit: "Hypoallergenic, ultra-concentrated for 60 fresh loads.",
      image: "https://placehold.co/600x750/e2e2d5/5B6D4A?text=Laundry+Detergent",
      badge: "New",
      description: "Infused with therapeutic-grade French lavender, this ultra-concentrated detergent is tough on stains but gentle enough for the most sensitive skin. One bottle provides up to 60 loads of botanical freshness."
    },
    {
      id: 3,
      title: "Botanical Silk Body Wash",
      price: "$18.00",
      rating: 4.7,
      benefit: "pH balanced with aloe vera and cold-pressed jojoba.",
      image: "https://placehold.co/600x750/f5f5f0/5B6D4A?text=Silk+Body+Wash",
      badge: "Sale",
      description: "Transform your daily shower into a spa experience. Our pH-balanced formula uses organic aloe leaf juice and moisture-locking jojoba oil to leave skin feeling remarkably soft and hydrated, never stripped."
    },
    {
      id: 4,
      title: "Mountain Mist Air Refresher",
      price: "$12.00",
      rating: 4.6,
      benefit: "Eliminates odors naturally without synthetic fragrance.",
      image: "https://placehold.co/600x750/e2e2d5/5B6D4A?text=Air+Refresher",
      description: "Don't just mask odors—neutralize them. Our plant-derived formula captures odor molecules mid-air, leaving behind only the crisp, clean scent of high-altitude mountain air and wild eucalyptus."
    }
  ];

  return (
    <section id="products" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="mb-12">
          <span className="text-brand-muted font-bold uppercase tracking-widest text-[10px] mb-4 block">Bestselling Essentials</span>
          <h2 className="text-3xl font-display font-bold text-slate-800 tracking-tight">Handcrafted with care for your sanctuary</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {products.map(p => (
            <ProductCard 
              key={p.id} 
              id={p.id}
              title={p.title}
              price={p.price}
              rating={p.rating}
              image={p.image}
              badge={p.badge}
              benefit={p.benefit}
              onAddToCart={addToCart} 
              onQuickView={() => onQuickView(p)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

const Categories = () => {
  const categories = [
    { name: "Home Cleaning", desc: "Non-toxic solutions for every room", image: "https://placehold.co/400x500/f5f5f0/5A5A40?text=Cleaning" },
    { name: "Laundry", desc: "Gentle on skin, tough on dirt", image: "https://placehold.co/400x500/e2e2d5/5A5A40?text=Laundry" },
    { name: "Skincare", desc: "Real plants, real radiance", image: "https://placehold.co/400x500/f5f5f0/5A5A40?text=Skincare" },
    { name: "Hair Care", desc: "Natural vitality and shine", image: "https://placehold.co/400x500/e2e2d5/5A5A40?text=Hair" },
    { name: "Air Care", desc: "Freshness from nature", image: "https://placehold.co/400x500/f5f5f0/5A5A40?text=Air" }
  ];

  return (
    <section className="py-24 bg-brand-warm">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <h2 className="text-3xl font-display font-bold text-slate-800 mb-12 text-center md:text-left">Shop by Category</h2>
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 md:gap-6">
          {categories.map((cat, i) => (
            <motion.div 
              key={i}
              whileHover={{ scale: 1.02 }}
              className="relative aspect-[3/4] rounded-2xl overflow-hidden group cursor-pointer"
            >
              <img src={cat.image} alt={cat.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex flex-col justify-end p-5 md:p-6 text-white">
                <h3 className="font-display font-bold text-lg md:text-xl mb-1">{cat.name}</h3>
                <p className="text-[10px] md:text-xs opacity-80 uppercase tracking-widest font-bold">{cat.desc}</p>
                <div className="mt-4 flex items-center text-xs font-bold text-brand-secondary opacity-0 group-hover:opacity-100 transition-opacity">
                  Explore <ChevronRight className="w-4 h-4 ml-1" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const WhyChooseUs = () => {
  const reasons = [
    { icon: <ShieldCheck className="w-8 h-8" />, title: "Safe for Family & Pets", desc: "Zero harsh chemicals. Breathe easy knowing your home is truly safe." },
    { icon: <CheckCircle2 className="w-8 h-8" />, title: "Dermatologist Tested", desc: "Formulated for sensitivity. No rashes, no irritation—just clean." },
    { icon: <Leaf className="w-8 h-8" />, title: "Biodegradable Formula", desc: "Our formulas break down safely in the ecosystem, protecting our water." },
    { icon: <Star className="w-8 h-8" />, title: "Satisfaction Guaranteed", desc: "Not in love? Return within 30 days for a full, hassle-free refund." }
  ];

  return (
    <section id="about" className="py-24 bg-brand-primary text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Clean shouldn't mean compromise</h2>
          <p className="text-brand-secondary/80 text-lg">We spent years perfecting formulas that actually work, without a single drop of the toxic stuff found in traditional brands.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {reasons.map((r, i) => (
            <div key={i} className="flex flex-col items-center text-center group">
              <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110 group-hover:bg-white/20">
                {r.icon}
              </div>
              <h3 className="text-xl font-display font-bold mb-3">{r.title}</h3>
              <p className="text-brand-secondary/70 leading-relaxed text-sm">{r.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const HowItWorks = () => {
  const steps = [
    { num: "01", title: "Browse our range", desc: "Selection of essentials tailored for a modern, conscious home." },
    { num: "02", title: "Choose essentials", desc: "Add to your bundle or buy individual items as you need them." },
    { num: "03", title: "Delivered to door", desc: "Carbon-neutral shipping right to your doorstep, every time." }
  ];

  return (
    <section id="how-it-works" className="py-24 bg-white border-b border-brand-accent/20">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-display font-bold text-slate-800">Freshness in 3 simple steps</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 relative">
          {/* Connecting Line */}
          <div className="hidden md:block absolute top-[2.5rem] left-[20%] right-[20%] h-[1px] bg-brand-accent/30" />
          
          {steps.map((s, i) => (
            <div key={i} className="flex flex-col items-center text-center relative">
              <div className="w-20 h-20 bg-brand-warm rounded-full flex items-center justify-center border-4 border-white shadow-brand-accent/10 shadow-lg text-brand-primary font-display font-black text-2xl mb-8 relative z-10 transition-colors group">
                {s.num}
              </div>
              <h3 className="text-xl font-display font-bold text-slate-800 mb-3">{s.title}</h3>
              <p className="text-slate-500 max-w-xs">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const reviews = [
    {
      name: "Sarah Jenkins",
      location: "Austin, TX",
      rating: 5,
      text: "The Lavender Laundry Detergent is a game-changer. My kids have sensitive skin and we've had ZERO issues since switching. Plus, the house smells like a spa!"
    },
    {
      name: "Marcus Thorne",
      location: "Seattle, WA",
      rating: 5,
      text: "Finally a multi-surface cleaner that doesn't make me cough. It actually cuts through the kitchen grease perfectly. I'm a customer for life."
    },
    {
      name: "Elaina Rossi",
      location: "Miami, FL",
      rating: 4.8,
      text: "I was skeptical about natural body washes, but the Botanical Silk is incredible. My skin feels so much more hydrated compared to the drugstore brands."
    }
  ];

  return (
    <section id="reviews" className="py-24 bg-brand-secondary">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="text-center mb-16 px-4">
          <h2 className="text-3xl font-display font-bold text-slate-800 mb-4">Loved by 50,000+ households</h2>
          <div className="flex items-center justify-center gap-1 text-amber-500">
            <Star className="w-5 h-5 fill-current" />
            <Star className="w-5 h-5 fill-current" />
            <Star className="w-5 h-5 fill-current" />
            <Star className="w-5 h-5 fill-current" />
            <Star className="w-5 h-5 fill-current" />
            <span className="text-slate-800 font-bold ml-2">4.9/5 Overall Rating</span>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((r, i) => (
            <div key={i} className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-brand-accent/20 h-full flex flex-col">
              <div className="flex gap-1 mb-6 text-amber-400">
                {[...Array(5)].map((_, idx) => (
                  <Star key={idx} className={`w-4 h-4 fill-current ${idx >= Math.floor(r.rating) ? 'opacity-20' : ''}`} />
                ))}
              </div>
              <p className="text-slate-600 italic text-lg leading-relaxed mb-8 flex-1">"{r.text}"</p>
              <div>
                <p className="font-display font-bold text-slate-800">{r.name}</p>
                <p className="text-slate-400 text-sm">{r.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const PromotionBanner = () => {
  return (
    <section className="py-12 md:py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="bg-brand-accent/30 rounded-[3rem] p-8 md:p-16 flex flex-col lg:flex-row items-center justify-between gap-12 overflow-hidden relative group">
          <div className="absolute -top-24 -left-24 w-64 h-64 bg-white/40 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-1000" />
          
          <div className="max-w-2xl text-center lg:text-left relative z-10">
            <span className="bg-brand-primary text-white text-[10px] font-bold px-3 py-1.5 rounded-full uppercase tracking-widest mb-6 inline-block">Special Offer</span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-slate-800 mb-6 leading-tight">Starter Home Kit <br/> <span className="text-brand-primary">Save 30% Today</span></h2>
            <p className="text-slate-600 text-lg mb-8">Get all our top-rated essentials in one pack. The perfect way to start your toxic-free journey.</p>
            
            <div className="flex flex-col sm:flex-row items-center gap-6">
              <button className="w-full sm:w-auto bg-brand-primary text-white px-10 py-5 rounded-3xl font-bold text-lg hover:shadow-xl hover:shadow-brand-primary/20 transition-all active:scale-95">
                Claim Bundle Offer
              </button>
              <div className="flex flex-col items-center sm:items-start text-brand-primary">
                <span className="font-bold flex items-center">
                  <Clock className="w-4 h-4 mr-2" />
                  Limited Time Only
                </span>
                <span className="text-3xl font-display font-black">02:14:55</span>
              </div>
            </div>
          </div>
          
          <div className="w-full max-w-md relative animate-float">
             <img src="https://placehold.co/800x800/f5f5f0/5A5A40?text=The+Starter+Kit" alt="Starter Kit" className="w-full rounded-2xl shadow-2xl skew-y-3" />
             <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl flex flex-col items-center">
               <span className="text-slate-400 line-through text-lg font-bold">$125.00</span>
               <span className="text-brand-primary text-4xl font-display font-black">$85.00</span>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-white border-t border-brand-accent/20 pt-24 pb-12 text-[#2D312A]">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-brand-primary rounded-full flex items-center justify-center text-white font-display font-bold text-lg">P</div>
              <span className="font-display font-bold text-xl tracking-tighter uppercase">PURENEST</span>
            </div>
            <p className="text-brand-muted mb-8 max-w-xs leading-relaxed">
              Exceptional household and personal care products made for the modern conscious family. Founded in 2024.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 border border-brand-accent/50 rounded-full flex items-center justify-center hover:bg-brand-primary hover:text-white transition-all"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="w-10 h-10 border border-brand-accent/50 rounded-full flex items-center justify-center hover:bg-brand-primary hover:text-white transition-all"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="w-10 h-10 border border-brand-accent/50 rounded-full flex items-center justify-center hover:bg-brand-primary hover:text-white transition-all"><Twitter className="w-5 h-5" /></a>
            </div>
          </div>
          
          <div>
            <h4 className="font-display font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-4 text-white/60 font-medium">
              <li><a href="#" className="hover:text-white transition-colors">Shop All</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Best Sellers</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Our Mission</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Bundle & Save</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-lg mb-6">Resources</h4>
            <ul className="space-y-4 text-white/60 font-medium">
              <li><a href="#" className="hover:text-white transition-colors">FAQs</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Returns & Refunds</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Shipping Info</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact Support</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-lg mb-6">Legal</h4>
            <ul className="space-y-4 text-white/60 font-medium">
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Sustainability Report</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-bold text-white/40 uppercase tracking-widest">
          <p>© 2026 PURELY CO. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-8">
            <p className="flex items-center gap-2 tracking-normal capitalize font-normal italic">Made with love for the planet</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

const FloatingShopButton = () => (
  <motion.button 
    initial={{ scale: 0, opacity: 0 }}
    animate={{ scale: 1, opacity: 1 }}
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    className="fixed md:hidden bottom-6 right-6 z-40 bg-brand-primary text-white p-5 rounded-full shadow-2xl shadow-brand-primary/40 flex items-center justify-center"
  >
    <ShoppingBag className="w-8 h-8" />
  </motion.button>
);

// --- Main App ---

export default function App() {
  const [cartCount, setCartCount] = useState(0);
  const [showNewsletter, setShowNewsletter] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);

  useEffect(() => {
    // Show newsletter after 3 seconds
    const timer = setTimeout(() => setShowNewsletter(true), 3000);
    return () => clearTimeout(timer);
  }, []);

  const addToCart = () => setCartCount(prev => prev + 1);

  const handleQuickView = (product: Product) => {
    setSelectedProduct(product);
    setIsQuickViewOpen(true);
  };

  return (
    <div className="min-h-screen font-sans">
      <Navbar cartCount={cartCount} />

      {/* 1. HERO SECTION */}
      <header className="relative pt-32 pb-20 md:pt-48 md:pb-40 overflow-hidden bg-brand-secondary">
        <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:items-center">
            <motion.div 
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="max-w-2xl px-4 lg:px-0"
            >
              <div className="inline-flex items-center gap-2 bg-brand-primary/5 border border-brand-primary/10 px-4 py-1.5 rounded-full text-brand-primary font-bold text-[10px] uppercase tracking-[0.2em] mb-6">
                Ethically Sourced & Consciously Made
              </div>
              <h1 className="text-5xl md:text-7xl lg:text-[80px] font-display font-bold text-brand-primary leading-[1.05] mb-8 tracking-tighter">
                Elevate your home,<br /> 
                <span className="text-[#2D312A] opacity-90">respect the planet.</span>
              </h1>
              <p className="text-lg text-brand-muted mb-10 max-w-lg leading-relaxed font-medium">
                Experience a deeper clean with plant-based formulas that are safe for your family, pets, and the environment. Over 50,000+ households have made the switch.
              </p>
              <div className="cta-group flex flex-col sm:flex-row items-center gap-6">
                <button className="w-full sm:w-auto bg-brand-primary text-white px-10 py-5 rounded-full font-bold text-base shadow-xl shadow-brand-primary/10 hover:shadow-2xl hover:bg-brand-primary/95 transition-all hover:-translate-y-0.5 active:scale-95 group">
                  Explore Essentials
                </button>
                <span className="trust-statement text-brand-muted text-[13px] font-bold italic tracking-tight">★ 4.9/5 Average Rating</span>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
              className="relative px-8 lg:px-0"
            >
              <div className="relative aspect-square md:aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl">
                <img src="https://placehold.co/1200x1500/f5f5f0/5A5A40?text=Wellness+Rituals" alt="Brand Image" className="w-full h-full object-cover" />
                <div className="absolute inset-x-0 bottom-0 p-8 pt-20 bg-gradient-to-t from-black/20 text-white">
                  <div className="backdrop-blur-xl bg-white/10 p-6 rounded-2xl border border-white/20">
                    <p className="text-white/80 font-medium italic text-lg mb-2">"The only cleaner I'll use around my newborn. Truly pure."</p>
                    <p className="font-display font-bold">Emma S. — Certified Mother</p>
                  </div>
                </div>
              </div>
              {/* Floating Element */}
              <motion.div 
                animate={{ y: [0, -15, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className="absolute -bottom-10 -left-10 bg-white p-6 rounded-3xl shadow-2xl border border-brand-accent/20 hidden md:block"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center text-green-600">
                    <ShieldCheck className="w-7 h-7" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Safety Grade</p>
                    <p className="text-xl font-display font-black text-slate-800">100% Certified</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </header>

      <TrustBar />

      <Categories />

      <Bestsellers addToCart={addToCart} onQuickView={handleQuickView} />

      <WhyChooseUs />

      <HowItWorks />

      <Testimonials />

      <PromotionBanner />

      {/* 9. EMAIL SIGNUP / NEWSLETTER */}
      <section className="py-24 bg-brand-warm border-t border-brand-accent/20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="w-20 h-20 bg-brand-primary/10 rounded-full flex items-center justify-center mx-auto mb-10 text-brand-primary">
            <Mail className="w-10 h-10" />
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-800 mb-6">Join the Purely Inner Circle</h2>
          <p className="text-slate-500 text-lg mb-10">Get 10% off your first order and stay updated with the latest in natural home wellness. No spam, just pure goodness.</p>
          
          <form className="max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
            <div className="relative group">
              <input 
                type="email" 
                placeholder="Enter your email address" 
                className="w-full bg-white border-2 border-brand-accent/50 rounded-3xl px-8 py-5 pr-40 text-lg focus:outline-none focus:border-brand-primary transition-colors shadow-lg shadow-brand-accent/10"
              />
              <button 
                type="submit" 
                className="absolute top-2 right-2 bottom-2 bg-brand-primary text-white px-8 rounded-2xl font-bold hover:opacity-90 transition-opacity active:scale-95"
              >
                Sign Up
              </button>
            </div>
            <p className="mt-4 text-xs font-medium text-slate-400 uppercase tracking-tighter italic">We respect your privacy. Unsubscribe anytime.</p>
          </form>
        </div>
      </section>

      <Footer />

      <FloatingShopButton />

      <QuickViewModal 
        product={selectedProduct} 
        isOpen={isQuickViewOpen} 
        onClose={() => setIsQuickViewOpen(false)} 
        onAddToCart={addToCart}
      />

      {/* Newsletter Modal Backdrop */}
      <AnimatePresence>
        {showNewsletter && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white rounded-[3rem] w-full max-w-2xl overflow-hidden shadow-2xl relative"
            >
              <button 
                onClick={() => setShowNewsletter(false)}
                className="absolute top-6 right-6 p-2 rounded-full bg-slate-100 hover:bg-slate-200 transition-colors z-10"
              >
                <X className="w-5 h-5" />
              </button>
              
              <div className="flex flex-col md:flex-row h-full">
                <div className="w-full md:w-1/2 aspect-square md:aspect-auto">
                  <img src="https://placehold.co/600x800/f5f5f0/5A5A40?text=Welcome+Purely" alt="Newsletter" className="w-full h-full object-cover" />
                </div>
                <div className="w-full md:w-1/2 p-10 md:p-12 flex flex-col justify-center text-center md:text-left">
                  <span className="text-brand-primary font-black text-xs uppercase tracking-[0.2em] mb-4 block">Limited Time</span>
                  <h3 className="text-3xl md:text-4xl font-display font-bold text-slate-800 mb-4 leading-tight">Welcome to the family!</h3>
                  <p className="text-slate-500 mb-8 leading-relaxed">Sign up now for <span className="font-bold text-brand-primary">10% OFF</span> your first purchase.</p>
                  
                  <div className="space-y-4">
                    <input 
                      type="email" 
                      placeholder="Your email" 
                      className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 focus:outline-none focus:border-brand-primary"
                    />
                    <button 
                      className="w-full bg-slate-800 text-white py-4 rounded-2xl font-bold hover:shadow-xl transition-all"
                      onClick={() => setShowNewsletter(false)}
                    >
                      Get My Discount
                    </button>
                  </div>
                  <button className="mt-6 text-xs font-bold text-slate-400 uppercase border-b border-slate-200 pb-1" onClick={() => setShowNewsletter(false)}>No thanks, I prefer paying full price</button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes float {
          0% { transform: translateY(0px) skewY(3deg); }
          50% { transform: translateY(-20px) skewY(3deg); }
          100% { transform: translateY(0px) skewY(3deg); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
      `}} />
    </div>
  );
}
