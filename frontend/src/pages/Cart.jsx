import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, ShoppingBag, ArrowRight, Truck, CreditCard } from 'lucide-react';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';

const Cart = () => {
  const {
    cartItems,
    updateCartQty,
    removeFromCart,
    itemsPrice,
    shippingPrice,
    taxPrice,
    totalPrice,
    freeShippingProgress,
    freeShippingThreshold
  } = useContext(CartContext);

  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleCheckoutRedirect = () => {
    if (user) {
      navigate('/checkout');
    } else {
      navigate('/login?redirect=/checkout');
    }
  };

  if (cartItems.length === 0) {
    return (
      <div class="max-w-7xl mx-auto px-4 py-20 text-center space-y-5 min-h-[calc(100vh-12rem)] flex flex-col justify-center items-center">
        <div class="p-4 bg-brand-500/10 rounded-full text-brand-500 animate-bounce">
          <ShoppingBag class="h-10 w-10" />
        </div>
        <h2 class="text-2xl font-extrabold tracking-tight">Your Cart is Empty</h2>
        <p class="text-xs text-slate-400 max-w-xs mx-auto leading-relaxed">
          Looks like you haven't added any luxury tech accessories to your basket yet.
        </p>
        <Link
          to="/shop"
          class="inline-flex items-center gap-1.5 px-6 py-3 bg-brand-500 hover:bg-brand-600 rounded-xl text-xs font-bold text-white shadow-glow transition-all"
        >
          <span>Explore Aura Catalog</span>
          <ArrowRight class="h-4 w-4" />
        </Link>
      </div>
    );
  }

  return (
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 min-h-[calc(100vh-10rem)]">
      
      {/* Title */}
      <div class="border-b border-slate-200 dark:border-white/5 pb-5 mb-8">
        <span class="text-[10px] font-extrabold tracking-widest text-brand-500 uppercase">SHOPPING BASKET</span>
        <h1 class="text-3xl font-extrabold tracking-tight mt-1">Review Your Order</h1>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-10">
        
        {/* LEFT COLUMN: LIST OF CART ITEMS */}
        <div class="lg:col-span-2 space-y-6">
          
          {/* Free Shipping Alert banner */}
          <div class="p-4 rounded-2xl bg-white dark:bg-luxury-cardBg border border-slate-200/50 dark:border-white/5 space-y-3 shadow-md">
            <div class="flex items-center gap-3">
              <div class="p-2 bg-brand-500/10 text-brand-500 rounded-lg">
                <Truck class="h-4.5 w-4.5" />
              </div>
              <div class="text-xs">
                {itemsPrice >= freeShippingThreshold ? (
                  <span class="font-bold text-green-500">Congratulations! You have unlocked Free Courier Delivery.</span>
                ) : (
                  <span class="text-slate-400">
                    Add <strong class="text-brand-500">${(freeShippingThreshold - itemsPrice).toFixed(2)}</strong> more to secure **Free Global Delivery**.
                  </span>
                )}
              </div>
            </div>
            
            {/* Progress line */}
            <div class="w-full bg-slate-100 dark:bg-slate-900 h-2 rounded-full overflow-hidden">
              <div
                class="bg-brand-500 h-full transition-all duration-500"
                style={{ width: `${freeShippingProgress}%` }}
              ></div>
            </div>
          </div>

          {/* Cart table list */}
          <div class="space-y-4">
            {cartItems.map((item) => (
              <div
                key={item.product}
                class="p-5 rounded-2xl bg-white dark:bg-luxury-cardBg border border-slate-200/50 dark:border-white/5 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-md transition-transform duration-200"
              >
                {/* Thumbnail Image */}
                <div class="h-20 w-20 bg-slate-100 dark:bg-slate-900/50 rounded-xl p-2 flex items-center justify-center flex-shrink-0">
                  <img src={item.image} alt={item.name} class="max-h-full max-w-full object-contain" />
                </div>

                {/* Name & price metadata */}
                <div class="flex-grow text-center sm:text-left">
                  <Link to={`/product/${item.product}`} class="font-bold text-sm hover:text-brand-500 transition-colors">
                    {item.name}
                  </Link>
                  <p class="text-xs text-slate-400 mt-1">Unit Price: ${Number(item.price).toFixed(2)}</p>
                </div>

                {/* Qty Selector & Controls */}
                <div class="flex items-center gap-6">
                  
                  {/* Selector */}
                  <div class="flex items-center rounded-lg border border-slate-200 dark:border-white/5 bg-slate-50 dark:bg-slate-900/50 overflow-hidden">
                    <button
                      onClick={() => updateCartQty(item.product, Math.max(item.qty - 1, 1))}
                      class="px-2.5 py-1 font-bold hover:bg-slate-100 dark:hover:bg-slate-900 text-xs transition-colors"
                    >
                      -
                    </button>
                    <span class="px-3 text-xs font-bold">{item.qty}</span>
                    <button
                      onClick={() => updateCartQty(item.product, Math.min(item.qty + 1, item.stock))}
                      class="px-2.5 py-1 font-bold hover:bg-slate-100 dark:hover:bg-slate-900 text-xs transition-colors"
                    >
                      +
                    </button>
                  </div>

                  {/* Total price for line */}
                  <span class="font-extrabold text-sm w-16 text-right">
                    ${(item.price * item.qty).toFixed(2)}
                  </span>

                  {/* Remove button */}
                  <button
                    onClick={() => removeFromCart(item.product)}
                    class="p-2 rounded-xl text-rose-500 hover:bg-rose-500/10 active:scale-90 transition-all"
                    title="Remove item"
                  >
                    <Trash2 class="h-4.5 w-4.5" />
                  </button>

                </div>

              </div>
            ))}
          </div>

        </div>

        {/* RIGHT COLUMN: INVOICE COST BREAKDOWN */}
        <div class="lg:col-span-1">
          <div class="p-6 rounded-3xl bg-white dark:bg-luxury-cardBg border border-slate-200/50 dark:border-white/5 space-y-6 shadow-xl sticky top-24">
            
            <div class="border-b border-slate-100 dark:border-white/5 pb-4.5">
              <h3 class="font-extrabold text-md">Order Summary</h3>
            </div>

            <div class="space-y-3.5 text-xs">
              <div class="flex justify-between text-slate-400">
                <span>Items Subtotal ({cartItems.reduce((acc, item) => acc + item.qty, 0)})</span>
                <span class="font-bold text-slate-700 dark:text-slate-200">${itemsPrice.toFixed(2)}</span>
              </div>
              <div class="flex justify-between text-slate-400">
                <span>Estimated Taxes (8%)</span>
                <span class="font-bold text-slate-700 dark:text-slate-200">${taxPrice.toFixed(2)}</span>
              </div>
              <div class="flex justify-between text-slate-400">
                <span>Courier Shipping</span>
                <span class="font-bold text-slate-700 dark:text-slate-200">
                  {shippingPrice === 0 ? 'FREE' : `$${shippingPrice.toFixed(2)}`}
                </span>
              </div>

              <div class="border-t border-slate-100 dark:border-white/5 pt-4.5 flex justify-between text-sm">
                <span class="font-bold">Total Bill</span>
                <span class="font-extrabold text-brand-500">${totalPrice.toFixed(2)}</span>
              </div>
            </div>

            <button
              onClick={handleCheckoutRedirect}
              class="w-full py-3.5 rounded-xl bg-brand-500 hover:bg-brand-600 active:scale-98 font-bold text-xs text-white shadow-glow transition-all duration-300 flex items-center justify-center gap-2 mt-4"
            >
              <CreditCard class="h-4.5 w-4.5" />
              <span>Proceed to Checkout</span>
            </button>

            {/* Back shopping redirect */}
            <div class="text-center pt-2">
              <Link to="/shop" class="text-[10px] font-extrabold tracking-widest text-slate-400 hover:text-brand-500 uppercase">
                CONTINUE SHOPPING
              </Link>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
};

export default Cart;
