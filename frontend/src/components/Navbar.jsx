import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, Heart, Sun, Moon, LogOut, User, Search, Settings, ShieldAlert, Cpu } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';

const Navbar = ({ onCartToggle }) => {
  const { user, logout, theme, toggleTheme, apiMode } = useContext(AuthContext);
  const { cartItems, wishlist } = useContext(CartContext);
  const [searchVal, setSearchVal] = useState('');
  const [profileOpen, setProfileOpen] = useState(false);
  const navigate = useNavigate();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchVal.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchVal.trim())}`);
    } else {
      navigate('/shop');
    }
  };

  return (
    <nav class="sticky top-0 z-40 w-full transition-all duration-300 glass-nav dark:glass-nav bg-white/70 dark:bg-luxury-darkBg/80 backdrop-blur-md border-b border-slate-200/50 dark:border-white/5">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-16">
          
          {/* Logo */}
          <div class="flex-shrink-0 flex items-center">
            <Link to="/" class="flex items-center gap-1.5 font-bold text-2xl tracking-tight bg-gradient-to-r from-brand-500 to-luxury-gold bg-clip-text text-transparent">
              <span>AURA</span>
              <span class="h-2 w-2 rounded-full bg-brand-500 animate-pulse"></span>
            </Link>
          </div>

          {/* Search Bar - Amazon style but sleek */}
          <form onSubmit={handleSearchSubmit} class="hidden md:flex flex-grow max-w-md mx-8 relative">
            <div class="relative w-full">
              <input
                type="text"
                placeholder="Search premium products..."
                value={searchVal}
                onChange={(e) => setSearchVal(e.target.value)}
                class="w-full pl-10 pr-4 py-2 rounded-xl text-sm bg-slate-100 dark:bg-slate-900 border border-transparent focus:border-brand-500/30 focus:bg-white dark:focus:bg-black focus:outline-none transition-all duration-300"
              />
              <Search class="absolute left-3.5 top-2.5 h-4 w-4 text-slate-400" />
            </div>
            <button type="submit" class="hidden">Search</button>
          </form>

          {/* Navigation Controls */}
          <div class="flex items-center gap-4">
            
            {/* Shop Link */}
            <Link to="/shop" class="hidden sm:block text-sm font-semibold hover:text-brand-500 transition-colors duration-300">
              Shop
            </Link>

            {/* Server Mode HUD Badge */}
            <div class="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium border border-slate-200 dark:border-white/5 bg-slate-50 dark:bg-slate-950 text-slate-500 dark:text-slate-400 select-none">
              <Cpu class="h-3 w-3 text-brand-500" />
              <span>DB:</span>
              <span class={`font-semibold ${apiMode === 'Server' ? 'text-green-500' : 'text-purple-400'}`}>
                {apiMode}
              </span>
              <span class={`h-1.5 w-1.5 rounded-full ${apiMode === 'Server' ? 'bg-green-500 animate-pulse' : 'bg-purple-400 animate-pulse'}`}></span>
            </div>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              class="p-2 rounded-xl border border-transparent hover:bg-slate-100 dark:hover:bg-slate-900 transition-all duration-300"
              title="Toggle theme"
            >
              {theme === 'dark' ? <Sun class="h-4.5 w-4.5 text-luxury-gold" /> : <Moon class="h-4.5 w-4.5 text-slate-600" />}
            </button>

            {/* Wishlist Link */}
            <Link
              to="/shop?filter=wishlist"
              class="p-2 rounded-xl border border-transparent hover:bg-slate-100 dark:hover:bg-slate-900 transition-all duration-300 relative"
              title="Wishlist"
            >
              <Heart class="h-4.5 w-4.5 text-rose-500" />
              {wishlist.length > 0 && (
                <span class="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white animate-scale">
                  {wishlist.length}
                </span>
              )}
            </Link>

            {/* Shopping Cart Button */}
            <button
              onClick={onCartToggle}
              class="p-2 rounded-xl border border-transparent hover:bg-slate-100 dark:hover:bg-slate-900 transition-all duration-300 relative"
              title="Cart Drawer"
            >
              <ShoppingBag class="h-4.5 w-4.5 text-brand-500" />
              {cartItems.length > 0 && (
                <span class="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-brand-500 text-[10px] font-bold text-white animate-scale">
                  {cartItems.reduce((acc, item) => acc + item.qty, 0)}
                </span>
              )}
            </button>

            {/* User Profile dropdown */}
            <div class="relative">
              {user ? (
                <div>
                  <button
                    onClick={() => setProfileOpen(!profileOpen)}
                    class="flex items-center gap-1 p-1 rounded-xl border border-slate-200 dark:border-white/5 bg-slate-50 dark:bg-slate-950 focus:outline-none hover:border-brand-500/30 transition-all duration-300"
                  >
                    <div class="h-7 w-7 rounded-lg bg-brand-500/20 text-brand-500 flex items-center justify-center font-bold text-xs uppercase">
                      {user.name.charAt(0)}
                    </div>
                  </button>

                  {profileOpen && (
                    <div class="absolute right-0 mt-2 w-52 origin-top-right rounded-2xl bg-white dark:bg-luxury-cardBg p-2 shadow-2xl border border-slate-100 dark:border-white/5 focus:outline-none animate-slide-up">
                      <div class="px-3 py-2 border-b border-slate-100 dark:border-white/5 mb-1.5">
                        <p class="text-xs text-slate-400 font-medium">Signed in as</p>
                        <p class="text-sm font-semibold truncate">{user.name}</p>
                        {user.isAdmin && (
                          <span class="inline-flex items-center gap-1 mt-1 px-1.5 py-0.5 rounded text-[10px] font-bold bg-brand-500/10 text-brand-400">
                            <Settings class="h-2.5 w-2.5" /> Admin Portal
                          </span>
                        )}
                      </div>

                      {user.isAdmin && (
                        <Link
                          to="/admin"
                          onClick={() => setProfileOpen(false)}
                          class="flex w-full items-center gap-2 px-3 py-2 text-xs font-semibold rounded-xl hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors duration-200"
                        >
                          <Settings class="h-4 w-4 text-brand-400" />
                          <span>Admin Control</span>
                        </Link>
                      )}

                      <button
                        onClick={() => {
                          logout();
                          setProfileOpen(false);
                        }}
                        class="flex w-full items-center gap-2 px-3 py-2 text-xs font-semibold text-rose-500 rounded-xl hover:bg-rose-500/10 transition-colors duration-200 text-left"
                      >
                        <LogOut class="h-4 w-4" />
                        <span>Sign Out</span>
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  to="/login"
                  class="flex items-center justify-center p-2 rounded-xl bg-brand-500/10 hover:bg-brand-500 text-brand-500 hover:text-white text-xs font-bold transition-all duration-300"
                >
                  <User class="h-4 w-4" />
                </Link>
              )}
            </div>

          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
