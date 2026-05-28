import React, { useState, useContext } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import { X, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';

// Context & Pages
import { CartContext } from './context/CartContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AdminRoute from './components/AdminRoute';

import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Login from './pages/Login';
import Register from './pages/Register';
import AdminDashboard from './pages/AdminDashboard';

function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { cartItems, updateCartQty, removeFromCart, totalPrice, itemsPrice } = useContext(CartContext);

  const toggleCartDrawer = () => {
    setIsCartOpen(!isCartOpen);
  };

  return (
    <div class="relative min-h-screen flex flex-col justify-between">
      
      {/* 1. Global Navbar Navigation */}
      <Navbar onCartToggle={toggleCartDrawer} />

      {/* 2. Primary Route Router Views */}
      <main class="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          {/* Admin Protected Routes */}
          <Route element={<AdminRoute />}>
            <Route path="/admin" element={<AdminDashboard />} />
          </Route>
        </Routes>
      </main>

      {/* 3. Global Footer */}
      <Footer />

      {/* ==========================================
          GLIDE SLIDE-OUT QUICK SHOPPING CART DRAWER
      ========================================== */}
      {isCartOpen && (
        <div class="fixed inset-0 z-50 overflow-hidden animate-fade-in">
          
          {/* Backdrop blur overlay */}
          <div
            onClick={toggleCartDrawer}
            class="absolute inset-0 bg-slate-950/40 backdrop-blur-sm transition-opacity"
          ></div>

          <div class="absolute inset-y-0 right-0 max-w-full flex pl-10">
            <div class="w-screen max-w-md transform transition-all duration-300 animate-slide-in-right bg-white dark:bg-luxury-cardBg border-l border-slate-200 dark:border-white/5 flex flex-col justify-between shadow-2xl">
              
              {/* Drawer Title Header */}
              <div class="px-6 py-5 border-b border-slate-100 dark:border-white/5 flex items-center justify-between">
                <div class="flex items-center gap-2">
                  <ShoppingBag class="h-4.5 w-4.5 text-brand-500" />
                  <h3 class="font-extrabold text-sm">Shopping Basket ({cartItems.length})</h3>
                </div>
                <button
                  onClick={toggleCartDrawer}
                  class="p-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors text-slate-400 hover:text-slate-200"
                >
                  <X class="h-4.5 w-4.5" />
                </button>
              </div>

              {/* Items List body */}
              <div class="flex-grow overflow-y-auto p-6 space-y-4">
                {cartItems.length === 0 ? (
                  <div class="h-full flex flex-col items-center justify-center text-center space-y-3">
                    <ShoppingBag class="h-10 w-10 text-slate-300 dark:text-slate-700 animate-pulse" />
                    <p class="text-xs text-slate-400 font-medium">Your shopping basket is empty</p>
                    <button
                      onClick={toggleCartDrawer}
                      class="text-[10px] font-extrabold uppercase text-brand-500 tracking-wider hover:underline"
                    >
                      BROWSE CATALOG
                    </button>
                  </div>
                ) : (
                  <div class="space-y-4">
                    {cartItems.map((item) => (
                      <div
                        key={item.product}
                        class="flex items-center gap-4 p-3 rounded-xl border border-slate-100 dark:border-white/5 bg-slate-50/50 dark:bg-slate-900/30"
                      >
                        <div class="h-12 w-12 bg-slate-100 dark:bg-slate-900 rounded-lg p-1 flex items-center justify-center flex-shrink-0">
                          <img src={item.image} alt={item.name} class="max-h-full max-w-full object-contain" />
                        </div>
                        <div class="flex-grow min-w-0">
                          <Link
                            to={`/product/${item.product}`}
                            onClick={toggleCartDrawer}
                            class="font-bold text-xs hover:text-brand-500 transition-colors block truncate"
                          >
                            {item.name}
                          </Link>
                          <div class="flex items-center justify-between mt-1 text-[11px]">
                            <span class="text-slate-400">${item.price.toFixed(2)}</span>
                            
                            {/* Qty Selector */}
                            <div class="flex items-center rounded bg-slate-100 dark:bg-slate-900 overflow-hidden">
                              <button
                                onClick={() => updateCartQty(item.product, Math.max(item.qty - 1, 1))}
                                class="px-1.5 py-0.5 font-bold hover:bg-slate-200 dark:hover:bg-slate-950 text-[10px] transition-colors"
                              >
                                -
                              </button>
                              <span class="px-2 text-[10px] font-bold">{item.qty}</span>
                              <button
                                onClick={() => updateCartQty(item.product, Math.min(item.qty + 1, item.stock))}
                                class="px-1.5 py-0.5 font-bold hover:bg-slate-200 dark:hover:bg-slate-950 text-[10px] transition-colors"
                              >
                                +
                              </button>
                            </div>
                          </div>
                        </div>

                        {/* Trash */}
                        <button
                          onClick={() => removeFromCart(item.product)}
                          class="text-rose-500 p-1 rounded hover:bg-rose-500/10 transition-colors"
                          title="Remove item"
                        >
                          <Trash2 class="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Invoice footer summaries */}
              {cartItems.length > 0 && (
                <div class="p-6 border-t border-slate-100 dark:border-white/5 space-y-4 bg-slate-50 dark:bg-slate-900/10">
                  <div class="flex justify-between text-xs font-semibold">
                    <span class="text-slate-400">Items subtotal:</span>
                    <span class="font-extrabold text-sm">${itemsPrice.toFixed(2)}</span>
                  </div>

                  <div class="space-y-2">
                    <Link
                      to="/checkout"
                      onClick={toggleCartDrawer}
                      class="w-full py-3 rounded-xl bg-brand-500 hover:bg-brand-600 font-bold text-xs text-white shadow-glow transition-all flex items-center justify-center gap-1.5"
                    >
                      <span>Checkout Order</span>
                      <ArrowRight class="h-4 w-4" />
                    </Link>
                    
                    <Link
                      to="/cart"
                      onClick={toggleCartDrawer}
                      class="w-full py-2.5 rounded-xl border border-slate-200 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-slate-950 font-semibold text-xs text-center block transition-colors"
                    >
                      View Detailed Cart
                    </Link>
                  </div>
                </div>
              )}

            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default App;
