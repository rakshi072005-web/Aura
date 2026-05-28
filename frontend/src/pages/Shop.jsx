import React, { useState, useEffect, useContext } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { Filter, SlidersHorizontal, Heart, Search, ArrowUpDown, HelpCircle } from 'lucide-react';
import { productService } from '../api';
import { CartContext } from '../context/CartContext';
import ProductCard from '../components/ProductCard';

const Shop = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('All');
  const [searchVal, setSearchVal] = useState('');
  const [sort, setSort] = useState('newest');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  const { wishlist } = useContext(CartContext);

  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const searchKeyword = searchParams.get('search') || '';
  const initialCategory = searchParams.get('category') || 'All';
  const filterType = searchParams.get('filter') || '';

  const isWishlistMode = filterType === 'wishlist';

  // Categories list
  const categoriesList = ['All', 'Audio', 'Wearables', 'Accessories', 'Furniture'];

  useEffect(() => {
    // Parse navigation query terms
    if (searchKeyword) {
      setSearchVal(searchKeyword);
    }
    if (initialCategory) {
      setCategory(initialCategory);
    }
  }, [searchKeyword, initialCategory]);

  useEffect(() => {
    if (isWishlistMode) {
      setLoading(false);
      return;
    }

    const fetchFiltered = async () => {
      setLoading(true);
      try {
        const fetched = await productService.getAll({
          category,
          search: searchVal,
          sort,
          minPrice,
          maxPrice,
        });
        setProducts(fetched);
      } catch (err) {
        console.error('Failed fetching shop list:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchFiltered();
  }, [category, searchVal, sort, minPrice, maxPrice, isWishlistMode]);

  const handleResetFilters = () => {
    setCategory('All');
    setSearchVal('');
    setSort('newest');
    setMinPrice('');
    setMaxPrice('');
  };

  return (
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 min-h-[calc(100vh-10rem)]">
      
      {/* 1. Header titles */}
      <div class="flex flex-col md:flex-row md:items-end justify-between border-b border-slate-200 dark:border-white/5 pb-6 mb-8 gap-4">
        <div>
          <span class="text-[10px] font-extrabold tracking-widest text-brand-500 uppercase">
            {isWishlistMode ? 'FAVORITES PORTAL' : 'AURA CATALOG'}
          </span>
          <h1 class="text-3xl font-extrabold tracking-tight mt-1">
            {isWishlistMode ? 'My Saved Wishlist' : 'Explore Collections'}
          </h1>
        </div>
        
        {!isWishlistMode && (
          <div class="flex items-center gap-3">
            <span class="text-xs text-slate-400 font-semibold">{products.length} Products Found</span>
          </div>
        )}
      </div>

      {/* 2. Main layout */}
      <div class="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* SIDEBAR FILTERS (Only visible if not in wishlist mode) */}
        {!isWishlistMode ? (
          <div class="lg:col-span-1 space-y-6">
            <div class="p-6 rounded-2xl bg-white dark:bg-luxury-cardBg border border-slate-200/50 dark:border-white/5 space-y-6">
              
              {/* Header */}
              <div class="flex items-center justify-between border-b border-slate-100 dark:border-white/5 pb-3">
                <span class="text-xs font-bold uppercase tracking-wider flex items-center gap-2">
                  <Filter class="h-4.5 w-4.5 text-brand-500" />
                  <span>Filters</span>
                </span>
                <button
                  onClick={handleResetFilters}
                  class="text-[10px] font-bold text-slate-400 hover:text-brand-500 transition-colors"
                >
                  Reset All
                </button>
              </div>

              {/* Search input in sidebar */}
              <div class="space-y-2">
                <label class="block text-[10px] font-extrabold uppercase tracking-widest text-slate-400">Search</label>
                <div class="relative">
                  <input
                    type="text"
                    placeholder="Keywords..."
                    value={searchVal}
                    onChange={(e) => setSearchVal(e.target.value)}
                    class="w-full pl-9 pr-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-white/5 focus:border-brand-500/30 focus:outline-none transition-all duration-300"
                  />
                  <Search class="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
                </div>
              </div>

              {/* Category selector */}
              <div class="space-y-2">
                <label class="block text-[10px] font-extrabold uppercase tracking-widest text-slate-400">Category</label>
                <div class="flex flex-col gap-1.5">
                  {categoriesList.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setCategory(cat)}
                      class={`w-full text-left py-2 px-3 rounded-xl text-xs font-semibold transition-all duration-200 ${
                        category === cat
                          ? 'bg-brand-500 text-white font-bold'
                          : 'hover:bg-slate-50 dark:hover:bg-slate-900/50 text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price filter */}
              <div class="space-y-2.5">
                <label class="block text-[10px] font-extrabold uppercase tracking-widest text-slate-400">Price Bounds ($)</label>
                <div class="grid grid-cols-2 gap-2">
                  <input
                    type="number"
                    placeholder="Min"
                    value={minPrice}
                    onChange={(e) => setMinPrice(e.target.value)}
                    class="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-white/5 focus:border-brand-500/30 focus:outline-none"
                  />
                  <input
                    type="number"
                    placeholder="Max"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(e.target.value)}
                    class="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-white/5 focus:border-brand-500/30 focus:outline-none"
                  />
                </div>
              </div>

              {/* Sorting dropdown */}
              <div class="space-y-2">
                <label class="block text-[10px] font-extrabold uppercase tracking-widest text-slate-400">Sort By</label>
                <div class="relative">
                  <select
                    value={sort}
                    onChange={(e) => setSort(e.target.value)}
                    class="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-white/5 focus:outline-none appearance-none cursor-pointer"
                  >
                    <option value="newest">New Arrivals</option>
                    <option value="priceAsc">Price: Low to High</option>
                    <option value="priceDesc">Price: High to Low</option>
                    <option value="rating">Top Customer Rated</option>
                  </select>
                  <ArrowUpDown class="absolute right-3.5 top-2.5 h-3.5 w-3.5 text-slate-400 pointer-events-none" />
                </div>
              </div>

            </div>
          </div>
        ) : (
          /* Empty sidebar filler for center visual weight in wishlist mode */
          <div class="hidden lg:block lg:col-span-1">
            <div class="p-6 rounded-2xl bg-gradient-to-br from-brand-500/5 to-luxury-gold/5 border border-brand-500/10 text-center space-y-4">
              <div class="h-10 w-10 bg-rose-500/10 text-rose-500 rounded-full flex items-center justify-center mx-auto">
                <Heart class="h-5 w-5 fill-rose-500" />
              </div>
              <h3 class="font-bold text-sm">Wishlist Portal</h3>
              <p class="text-[10px] leading-relaxed text-slate-400">Your liked items are securely synced in real-time in your account browser.</p>
              <Link to="/shop" class="inline-block text-[10px] font-extrabold text-brand-500 hover:underline">
                BROWSE PRODUCTS
              </Link>
            </div>
          </div>
        )}

        {/* PRODUCTS GRID catalog */}
        <div class="lg:col-span-3">
          {loading ? (
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 6].map((n) => (
                <div key={n} class="h-[390px] rounded-2xl bg-white dark:bg-luxury-cardBg border border-slate-100 dark:border-white/5 p-5 animate-pulse flex flex-col justify-between">
                  <div class="h-48 rounded-xl bg-slate-200 dark:bg-slate-800"></div>
                  <div class="h-24 bg-slate-200 dark:bg-slate-800 rounded mt-4"></div>
                  <div class="h-8 bg-slate-200 dark:bg-slate-800 rounded mt-4"></div>
                </div>
              ))}
            </div>
          ) : isWishlistMode ? (
            wishlist.length === 0 ? (
              <div class="text-center py-20 bg-white dark:bg-luxury-cardBg border border-slate-200/50 dark:border-white/5 rounded-3xl p-8 space-y-4">
                <Heart class="h-12 w-12 text-slate-300 dark:text-slate-700 mx-auto" />
                <h3 class="font-extrabold text-lg">Your Wishlist is Empty</h3>
                <p class="text-xs text-slate-400 max-w-xs mx-auto">Heart your favorite premium electronics to keep them organized here.</p>
                <Link to="/shop" class="inline-block px-5 py-2.5 bg-brand-500 hover:bg-brand-600 rounded-xl text-xs font-bold text-white shadow-glow">
                  Return to Store Catalog
                </Link>
              </div>
            ) : (
              <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {wishlist.map((prod) => (
                  <ProductCard key={prod._id} product={prod} />
                ))}
              </div>
            )
          ) : products.length === 0 ? (
            <div class="text-center py-20 bg-white dark:bg-luxury-cardBg border border-slate-200/50 dark:border-white/5 rounded-3xl p-8 space-y-4">
              <HelpCircle class="h-12 w-12 text-slate-300 dark:text-slate-700 mx-auto" />
              <h3 class="font-extrabold text-lg">No Products Found</h3>
              <p class="text-xs text-slate-400 max-w-xs mx-auto">Try adjusting your pricing sliders, changing categories, or clearing key terms.</p>
              <button onClick={handleResetFilters} class="inline-block px-5 py-2.5 bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 rounded-xl text-xs font-bold transition-all">
                Reset Store Filters
              </button>
            </div>
          ) : (
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((prod) => (
                <ProductCard key={prod._id} product={prod} />
              ))}
            </div>
          )}
        </div>

      </div>

    </div>
  );
};

export default Shop;
