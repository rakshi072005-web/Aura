import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, ShoppingBag, Radio, Compass, Keyboard, Armchair } from 'lucide-react';
import { productService } from '../api';
import ProductCard from '../components/ProductCard';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sliderIndex, setSliderIndex] = useState(0);

  // Hardcode gorgeous slides matching generated images
  const slides = [
    {
      title: 'SoundScape Pro',
      subtitle: 'Pure Audio Luxury',
      desc: 'Hybrid active noise cancellation, 40-hour battery, premium bronze accents.',
      bg: 'from-[#1a103c] to-[#09070f]',
      textGold: true,
      link: '/product/prod_1',
      tag: 'AURA EXCLUSIVE'
    },
    {
      title: 'Horizon AMOLED',
      subtitle: 'Minimalist Intelligence',
      desc: 'Bespoke interfaces, week-long battery, real-time advanced cardiovascular metrics.',
      bg: 'from-[#0b2b3a] to-[#09070f]',
      textGold: false,
      link: '/product/prod_2',
      tag: 'NEW RELEASE'
    },
    {
      title: 'ClickModern keyboard',
      subtitle: 'Satisfying Retro Click',
      desc: 'Linear switches, sage keycaps, double dampening foam, golden glow.',
      bg: 'from-[#2b3a1a] to-[#09070f]',
      textGold: true,
      link: '/product/prod_3',
      tag: 'BEST SELLER'
    }
  ];

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const products = await productService.getAll();
        // Take top 4 items as featured
        setFeaturedProducts(products.slice(0, 4));
      } catch (err) {
        console.error('Failed fetching featured list:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();

    // Auto rotate banner slides
    const interval = setInterval(() => {
      setSliderIndex((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div class="space-y-20 pb-24">
      
      {/* 1. Cinematic Dynamic Hero Slider */}
      <div class="relative w-full h-[520px] md:h-[600px] overflow-hidden bg-slate-950">
        {slides.map((slide, idx) => (
          <div
            key={idx}
            class={`absolute inset-0 bg-gradient-to-r ${slide.bg} flex items-center transition-all duration-1000 transform ${
              idx === sliderIndex ? 'opacity-100 scale-100 z-10' : 'opacity-0 scale-105 pointer-events-none'
            }`}
          >
            {/* Ambient glowing circles */}
            <div class="absolute top-1/4 left-1/4 h-[300px] w-[300px] rounded-full bg-brand-500/10 blur-[100px] animate-pulse"></div>
            
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-20">
              <div class="max-w-xl text-white space-y-6">
                
                <span class="inline-block px-3 py-1 text-[10px] font-extrabold tracking-widest uppercase rounded-full bg-brand-500/15 border border-brand-500/30 text-brand-300">
                  {slide.tag}
                </span>

                <h1 class="text-4xl md:text-6xl font-extrabold tracking-tight leading-none">
                  {slide.title}
                  <span class={`block text-xl md:text-2xl font-medium mt-3 ${slide.textGold ? 'text-luxury-gold' : 'text-cyan-400'}`}>
                    {slide.subtitle}
                  </span>
                </h1>

                <p class="text-sm md:text-base text-slate-300 font-light leading-relaxed">
                  {slide.desc}
                </p>

                <div class="pt-4 flex items-center gap-4">
                  <Link
                    to={slide.link}
                    class="px-6 py-3 rounded-xl bg-white text-slate-900 font-bold text-xs hover:bg-luxury-gold hover:text-slate-950 active:scale-95 transition-all duration-300 flex items-center gap-2"
                  >
                    <span>View Product</span>
                    <ArrowRight class="h-4 w-4" />
                  </Link>
                  <Link
                    to="/shop"
                    class="px-6 py-3 rounded-xl border border-white/20 hover:border-brand-500/40 text-white font-bold text-xs bg-white/5 hover:bg-brand-500/10 transition-all duration-300"
                  >
                    Browse Collections
                  </Link>
                </div>

              </div>
            </div>

          </div>
        ))}

        {/* Carousel indicators */}
        <div class="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2.5">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setSliderIndex(idx)}
              class={`h-1.5 rounded-full transition-all duration-300 ${
                idx === sliderIndex ? 'w-8 bg-brand-500' : 'w-2.5 bg-white/20'
              }`}
            ></button>
          ))}
        </div>

      </div>

      {/* 2. Interactive Premium Category Shortcuts */}
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center max-w-lg mx-auto mb-12">
          <span class="text-[10px] font-extrabold tracking-widest text-brand-500 uppercase">AURA ARCHITECTURE</span>
          <h2 class="text-2xl md:text-3xl font-extrabold tracking-tight mt-2">Curated By Category</h2>
          <p class="text-xs text-slate-400 mt-2">Designer devices sorted by your specific workspace needs</p>
        </div>

        <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
          <Link
            to="/shop?category=Audio"
            class="group p-6 rounded-2xl bg-white dark:bg-luxury-cardBg border border-slate-200/50 dark:border-white/5 text-center flex flex-col items-center gap-4 hover:shadow-glow dark:hover:shadow-glow hover:-translate-y-1.5 transition-all duration-300"
          >
            <div class="p-4 bg-brand-500/10 rounded-2xl text-brand-500 group-hover:scale-110 transition-transform duration-300">
              <Radio class="h-6 w-6" />
            </div>
            <div>
              <h3 class="font-bold text-sm">Premium Audio</h3>
              <p class="text-[10px] text-slate-400 mt-1">Noise Cancelling & Speakers</p>
            </div>
          </Link>

          <Link
            to="/shop?category=Wearables"
            class="group p-6 rounded-2xl bg-white dark:bg-luxury-cardBg border border-slate-200/50 dark:border-white/5 text-center flex flex-col items-center gap-4 hover:shadow-glow dark:hover:shadow-glow hover:-translate-y-1.5 transition-all duration-300"
          >
            <div class="p-4 bg-brand-500/10 rounded-2xl text-brand-500 group-hover:scale-110 transition-transform duration-300">
              <Compass class="h-6 w-6" />
            </div>
            <div>
              <h3 class="font-bold text-sm">Smart Wearables</h3>
              <p class="text-[10px] text-slate-400 mt-1">AMOLED Metric Watches</p>
            </div>
          </Link>

          <Link
            to="/shop?category=Accessories"
            class="group p-6 rounded-2xl bg-white dark:bg-luxury-cardBg border border-slate-200/50 dark:border-white/5 text-center flex flex-col items-center gap-4 hover:shadow-glow dark:hover:shadow-glow hover:-translate-y-1.5 transition-all duration-300"
          >
            <div class="p-4 bg-brand-500/10 rounded-2xl text-brand-500 group-hover:scale-110 transition-transform duration-300">
              <Keyboard class="h-6 w-6" />
            </div>
            <div>
              <h3 class="font-bold text-sm">Workspace Keys</h3>
              <p class="text-[10px] text-slate-400 mt-1">Mechanical Accessories</p>
            </div>
          </Link>

          <Link
            to="/shop?category=Furniture"
            class="group p-6 rounded-2xl bg-white dark:bg-luxury-cardBg border border-slate-200/50 dark:border-white/5 text-center flex flex-col items-center gap-4 hover:shadow-glow dark:hover:shadow-glow hover:-translate-y-1.5 transition-all duration-300"
          >
            <div class="p-4 bg-brand-500/10 rounded-2xl text-brand-500 group-hover:scale-110 transition-transform duration-300">
              <Armchair class="h-6 w-6" />
            </div>
            <div>
              <h3 class="font-bold text-sm">Ergonomics</h3>
              <p class="text-[10px] text-slate-400 mt-1">Productivity Seating</p>
            </div>
          </Link>
        </div>

      </div>

      {/* 3. Featured Showcase Grid */}
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <span class="text-[10px] font-extrabold tracking-widest text-brand-500 uppercase">CURATED COLLECTION</span>
            <h2 class="text-2xl md:text-3xl font-extrabold tracking-tight mt-2">New Product Additions</h2>
          </div>
          <Link
            to="/shop"
            class="inline-flex items-center gap-1.5 text-xs font-bold text-brand-500 hover:text-brand-600 transition-colors duration-200"
          >
            <span>Browse Full Catalog</span>
            <ArrowRight class="h-4 w-4" />
          </Link>
        </div>

        {loading ? (
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} class="h-[390px] rounded-2xl bg-white dark:bg-luxury-cardBg border border-slate-100 dark:border-white/5 p-5 animate-pulse flex flex-col justify-between">
                <div class="h-48 rounded-xl bg-slate-200 dark:bg-slate-800"></div>
                <div class="space-y-3 flex-grow mt-4">
                  <div class="h-3 w-1/4 bg-slate-200 dark:bg-slate-800 rounded"></div>
                  <div class="h-4 w-3/4 bg-slate-200 dark:bg-slate-800 rounded"></div>
                  <div class="h-3.5 w-full bg-slate-200 dark:bg-slate-800 rounded"></div>
                </div>
                <div class="h-8 bg-slate-200 dark:bg-slate-800 rounded mt-4"></div>
              </div>
            ))}
          </div>
        ) : (
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((prod) => (
              <ProductCard key={prod._id} product={prod} />
            ))}
          </div>
        )}

      </div>

      {/* 4. Luxury Aesthetic Promotion Banner */}
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="relative rounded-3xl overflow-hidden bg-gradient-to-r from-luxury-cardBg to-brand-950 border border-brand-500/10 p-8 md:p-14 text-white flex flex-col md:flex-row items-center justify-between gap-10 shadow-2xl">
          
          <div class="absolute right-0 top-0 h-[250px] w-[250px] rounded-full bg-brand-500/10 blur-[90px] animate-pulse"></div>

          <div class="max-w-lg space-y-4">
            <span class="text-[9px] font-extrabold tracking-widest text-luxury-gold uppercase bg-luxury-gold/10 px-2.5 py-1 rounded-full border border-luxury-gold/20">
              Limited Loyalty Event
            </span>
            <h2 class="text-3xl font-extrabold tracking-tight">Enjoy Absolute Free Shipping on Premium Office Upgrades</h2>
            <p class="text-xs text-slate-300 font-light leading-relaxed">
              Equip your workspace setup with linear-switched keyboards, ergonomic lumbar alignments, or studio microphones. Free courier shipping auto-applies on shopping totals exceeding $150.00.
            </p>
          </div>

          <div class="flex-shrink-0">
            <Link
              to="/shop"
              class="px-7 py-4.5 rounded-xl bg-brand-500 hover:bg-brand-600 active:scale-95 text-white font-bold text-xs transition-all duration-300 shadow-glow flex items-center gap-2"
            >
              <ShoppingBag class="h-4.5 w-4.5" />
              <span>Explore Aura Store</span>
            </Link>
          </div>

        </div>
      </div>

    </div>
  );
};

export default Home;
