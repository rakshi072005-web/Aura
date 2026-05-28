import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowRight, ShieldCheck, Truck, RefreshCw } from 'lucide-react';

const Footer = () => {
  return (
    <footer class="bg-slate-50 dark:bg-luxury-darkBg border-t border-slate-200 dark:border-white/5 transition-colors duration-300">
      
      {/* 3-Column Core Value Badges */}
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 border-b border-slate-200 dark:border-white/5">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="flex items-center gap-4 p-4 rounded-2xl bg-white dark:bg-luxury-cardBg border border-slate-100 dark:border-white/5">
            <div class="p-3 bg-brand-500/10 rounded-xl text-brand-500">
              <Truck class="h-6 w-6" />
            </div>
            <div>
              <h4 class="font-bold text-sm">Free Global Delivery</h4>
              <p class="text-xs text-slate-400">On all purchase invoices exceeding $150.00</p>
            </div>
          </div>
          <div class="flex items-center gap-4 p-4 rounded-2xl bg-white dark:bg-luxury-cardBg border border-slate-100 dark:border-white/5">
            <div class="p-3 bg-brand-500/10 rounded-xl text-brand-500">
              <RefreshCw class="h-6 w-6" />
            </div>
            <div>
              <h4 class="font-bold text-sm">30-Day Easy Returns</h4>
              <p class="text-xs text-slate-400">Zero questions asked product replacement</p>
            </div>
          </div>
          <div class="flex items-center gap-4 p-4 rounded-2xl bg-white dark:bg-luxury-cardBg border border-slate-100 dark:border-white/5">
            <div class="p-3 bg-brand-500/10 rounded-xl text-brand-500">
              <ShieldCheck class="h-6 w-6" />
            </div>
            <div>
              <h4 class="font-bold text-sm">100% Encrypted Payment</h4>
              <p class="text-xs text-slate-400">Secure banking SSL transaction processing</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Directory Links & Newsletter */}
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-10">
          
          {/* Logo & Vision */}
          <div class="md:col-span-1">
            <Link to="/" class="flex items-center gap-1.5 font-bold text-2xl tracking-tight bg-gradient-to-r from-brand-500 to-luxury-gold bg-clip-text text-transparent mb-4">
              <span>AURA</span>
              <span class="h-2 w-2 rounded-full bg-brand-500"></span>
            </Link>
            <p class="text-xs leading-relaxed text-slate-400">
              Reimagining the future of digital commerce. We select and curate premium lifestyle tech, accessories, and audio hardware to deliver absolute premium experiences to your doorstep.
            </p>
          </div>

          {/* Quick shop directories */}
          <div>
            <h5 class="font-bold text-sm tracking-wide uppercase mb-4 text-brand-500">Collections</h5>
            <ul class="space-y-2.5 text-xs text-slate-400">
              <li><Link to="/shop?category=Audio" class="hover:text-slate-100 transition-colors duration-200">Acoustic Audio</Link></li>
              <li><Link to="/shop?category=Wearables" class="hover:text-slate-100 transition-colors duration-200">Sleek Wearables</Link></li>
              <li><Link to="/shop?category=Accessories" class="hover:text-slate-100 transition-colors duration-200">Office Accessories</Link></li>
              <li><Link to="/shop?category=Furniture" class="hover:text-slate-100 transition-colors duration-200">Ergonomic Furniture</Link></li>
            </ul>
          </div>

          {/* Support pages */}
          <div>
            <h5 class="font-bold text-sm tracking-wide uppercase mb-4 text-brand-500">Store Support</h5>
            <ul class="space-y-2.5 text-xs text-slate-400">
              <li><a href="#" class="hover:text-slate-100 transition-colors duration-200">Customer Helpline</a></li>
              <li><a href="#" class="hover:text-slate-100 transition-colors duration-200">Shipping Policies</a></li>
              <li><a href="#" class="hover:text-slate-100 transition-colors duration-200">Privacy Clauses</a></li>
              <li><a href="#" class="hover:text-slate-100 transition-colors duration-200">Terms & Conditions</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div class="md:col-span-1">
            <h5 class="font-bold text-sm tracking-wide uppercase mb-4 text-luxury-gold">Aura Inner Circle</h5>
            <p class="text-xs text-slate-400 mb-4">Subscribe to receive private promotions, design notes, and new product drop alerts.</p>
            <form onSubmit={(e) => e.preventDefault()} class="relative flex items-center">
              <input
                type="email"
                placeholder="Enter email address"
                class="w-full px-3.5 py-2.5 pr-10 text-xs rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/5 focus:border-brand-500/40 focus:outline-none transition-all duration-200"
              />
              <button
                type="submit"
                class="absolute right-1 p-1.5 rounded-lg bg-brand-500 text-white hover:bg-brand-600 transition-colors duration-200"
              >
                <ArrowRight class="h-3 w-3" />
              </button>
            </form>
          </div>

        </div>

        {/* copyright and watermarks */}
        <div class="mt-16 pt-8 border-t border-slate-200 dark:border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-slate-400 font-medium">
          <p>© 2026 Aura E-Commerce Inc. All Rights Reserved.</p>
          <div class="flex items-center gap-6">
            <a href="#" class="hover:text-slate-100 transition-colors duration-200">Designed by Antigravity</a>
            <a href="#" class="hover:text-slate-100 transition-colors duration-200 font-semibold tracking-wider text-brand-500">MERN INTEGRATED</a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
