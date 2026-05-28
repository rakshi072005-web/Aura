import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { Star, Heart, ShoppingCart } from 'lucide-react';
import { CartContext } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart, toggleWishlist, isInWishlist } = useContext(CartContext);
  const loved = isInWishlist(product._id);

  // Render yellow stars based on rating
  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating || 0);
    const hasHalf = rating % 1 >= 0.4;
    
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Star
          key={i}
          class={`h-3 w-3 ${
            i <= fullStars
              ? 'fill-amber-400 text-amber-400'
              : i === fullStars + 1 && hasHalf
              ? 'fill-amber-400/50 text-amber-400'
              : 'text-slate-300 dark:text-slate-700'
          }`}
        />
      );
    }
    return stars;
  };

  return (
    <div class="group relative rounded-2xl bg-white dark:bg-luxury-cardBg border border-slate-200/50 dark:border-white/5 overflow-hidden hover:shadow-glow-lg dark:hover:shadow-glow transition-all duration-300 flex flex-col justify-between h-[390px] animate-slide-up">
      
      {/* Upper Media Shell */}
      <div class="relative overflow-hidden bg-slate-100 dark:bg-slate-900/40 h-48 flex items-center justify-center">
        
        {/* Wishlist Icon */}
        <button
          onClick={() => toggleWishlist(product)}
          class="absolute top-3.5 right-3.5 z-10 p-2 rounded-xl bg-white/80 dark:bg-black/60 backdrop-blur-md border border-slate-100 dark:border-white/10 hover:scale-110 active:scale-95 transition-all duration-300 text-rose-500"
          title="Toggle Wishlist"
        >
          <Heart class={`h-4 w-4 ${loved ? 'fill-rose-500 text-rose-500' : ''}`} />
        </button>

        {/* Product Stock Alert if Low */}
        {product.stock === 0 ? (
          <span class="absolute top-3.5 left-3.5 z-10 px-2 py-0.5 rounded text-[9px] font-extrabold uppercase bg-rose-500/10 text-rose-500 tracking-wider">
            Out of Stock
          </span>
        ) : product.stock <= 3 ? (
          <span class="absolute top-3.5 left-3.5 z-10 px-2 py-0.5 rounded text-[9px] font-extrabold uppercase bg-amber-500/10 text-amber-500 tracking-wider">
            Only {product.stock} Left
          </span>
        ) : null}

        {/* Dynamic Image Link */}
        <Link to={`/product/${product._id}`} class="w-full h-full flex items-center justify-center p-4">
          <img
            src={product.image}
            alt={product.name}
            class="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
        </Link>
      </div>

      {/* Lower Details Content */}
      <div class="p-4.5 flex-grow flex flex-col justify-between">
        
        <div>
          {/* Category Tag */}
          <span class="text-[10px] font-extrabold tracking-widest text-brand-500 uppercase">
            {product.category}
          </span>

          {/* Title Link */}
          <Link to={`/product/${product._id}`} class="block mt-1">
            <h3 class="font-bold text-[15px] leading-tight text-slate-800 dark:text-slate-100 group-hover:text-brand-500 transition-colors duration-200 truncate">
              {product.name}
            </h3>
          </Link>

          {/* Brief Description */}
          <p class="text-xs text-slate-400 mt-1 line-clamp-2 leading-relaxed">
            {product.description}
          </p>
        </div>

        {/* Review Stars & Prices */}
        <div class="mt-3.5 flex flex-col gap-2.5">
          
          <div class="flex items-center gap-1.5">
            <div class="flex items-center">{renderStars(product.rating)}</div>
            <span class="text-[10px] font-semibold text-slate-400">
              ({product.numReviews || 0})
            </span>
          </div>

          <div class="flex items-center justify-between mt-1">
            <span class="text-lg font-extrabold tracking-tight">
              ${Number(product.price).toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </span>

            {/* Quick Add Button */}
            {product.stock > 0 ? (
              <button
                onClick={() => addToCart(product, 1)}
                class="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-brand-500 hover:bg-brand-600 active:scale-95 text-white text-[11px] font-bold transition-all duration-300"
              >
                <ShoppingCart class="h-3.5 w-3.5" />
                <span>Add</span>
              </button>
            ) : (
              <button
                disabled
                class="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-400 dark:text-slate-600 text-[11px] font-bold cursor-not-allowed"
              >
                <span>Sold</span>
              </button>
            )}
          </div>

        </div>

      </div>

    </div>
  );
};

export default ProductCard;
