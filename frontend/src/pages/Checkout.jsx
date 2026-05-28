import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CheckCircle2, ChevronRight, CreditCard, MapPin, ShieldCheck, ShoppingBag, ArrowLeft, ArrowRight } from 'lucide-react';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';
import { orderService } from '../api';

const Checkout = () => {
  const { cartItems, itemsPrice, taxPrice, shippingPrice, totalPrice, clearCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);

  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [createdOrder, setCreatedOrder] = useState(null);

  // Form State
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [country, setCountry] = useState('United States');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');

  const navigate = useNavigate();

  const handleNextStep = (e) => {
    e.preventDefault();
    setError('');

    if (step === 1) {
      if (!address || !city || !postalCode || !country) {
        return setError('Please fill in all shipping fields');
      }
      setStep(2);
    }
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setError('');

    if (!cardNumber || !expiry || !cvv) {
      return setError('Please fill in all credit card parameters');
    }

    setLoading(true);
    try {
      // Build order details object
      const orderPayload = {
        orderItems: cartItems,
        shippingAddress: { address, city, postalCode, country },
        paymentMethod: 'Credit Card',
        itemsPrice,
        taxPrice,
        shippingPrice,
        totalPrice,
        user: user._id
      };

      const result = await orderService.create(orderPayload, user.token);
      setCreatedOrder(result);
      clearCart(); // erase local cart
      setStep(3); // success view
    } catch (err) {
      setError(err.message || 'Payment authentication failed.');
    } finally {
      setLoading(false);
    }
  };

  // Prevent routing if cart empty and not success
  if (cartItems.length === 0 && step !== 3) {
    return (
      <div class="max-w-7xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 class="text-xl font-bold">Checkout Restricted</h2>
        <p class="text-xs text-slate-400">Your basket is currently empty. Please add items before checking out.</p>
        <Link to="/shop" class="inline-block px-5 py-2.5 bg-brand-500 rounded-xl text-xs font-bold text-white shadow-glow">
          Explore Aura Products
        </Link>
      </div>
    );
  }

  return (
    <div class="max-w-4xl mx-auto px-4 py-10 min-h-[calc(100vh-10rem)] flex flex-col justify-center">
      
      {/* 1. Multi-Step Header Indicators (only for Step 1 & 2) */}
      {step < 3 && (
        <div class="flex items-center justify-center gap-2 mb-10 text-xs font-bold uppercase tracking-wider text-slate-400 select-none">
          <div class={`flex items-center gap-1.5 ${step === 1 ? 'text-brand-500' : 'text-green-500'}`}>
            <span class={`h-5 w-5 rounded-full flex items-center justify-center text-[10px] font-extrabold border ${step === 1 ? 'border-brand-500 bg-brand-500/10' : 'border-green-500 bg-green-500/10'}`}>
              1
            </span>
            <span>Delivery</span>
          </div>
          <ChevronRight class="h-4 w-4" />
          <div class={`flex items-center gap-1.5 ${step === 2 ? 'text-brand-500' : 'text-slate-400'}`}>
            <span class={`h-5 w-5 rounded-full flex items-center justify-center text-[10px] font-extrabold border ${step === 2 ? 'border-brand-500 bg-brand-500/10' : 'border-slate-300 dark:border-white/10'}`}>
              2
            </span>
            <span>Payment</span>
          </div>
          <ChevronRight class="h-4 w-4" />
          <div class="flex items-center gap-1.5">
            <span class="h-5 w-5 rounded-full flex items-center justify-center text-[10px] font-extrabold border border-slate-300 dark:border-white/10">
              3
            </span>
            <span>Completed</span>
          </div>
        </div>
      )}

      {error && (
        <div class="mb-5 p-3.5 rounded-xl text-xs font-semibold bg-rose-500/10 border border-rose-500/20 text-rose-500 animate-fade-in">
          {error}
        </div>
      )}

      {/* 2. Wizard Pages */}
      <div class="bg-white dark:bg-luxury-cardBg border border-slate-200/50 dark:border-white/5 rounded-3xl p-6 md:p-10 shadow-2xl">
        
        {/* STEP 1: SHIPPING COORDINATES */}
        {step === 1 && (
          <form onSubmit={handleNextStep} class="space-y-6">
            
            <div class="border-b border-slate-100 dark:border-white/5 pb-4 mb-4">
              <h2 class="text-xl font-extrabold tracking-tight flex items-center gap-2">
                <MapPin class="h-5 w-5 text-brand-500" />
                <span>Shipping Coordinates</span>
              </h2>
              <p class="text-[10px] text-slate-400 mt-1">Specify your physical delivery address details</p>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div class="md:col-span-2">
                <label class="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">Street Address</label>
                <input
                  type="text"
                  placeholder="123 Luxury Ave, Apt 4"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  class="w-full px-4 py-2.5 rounded-xl text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-white/5 focus:border-brand-500/30 focus:outline-none transition-all duration-300"
                />
              </div>

              <div>
                <label class="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">City</label>
                <input
                  type="text"
                  placeholder="New York"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  class="w-full px-4 py-2.5 rounded-xl text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-white/5 focus:border-brand-500/30 focus:outline-none transition-all"
                />
              </div>

              <div>
                <label class="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">Postal / ZIP Code</label>
                <input
                  type="text"
                  placeholder="10001"
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  class="w-full px-4 py-2.5 rounded-xl text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-white/5 focus:border-brand-500/30 focus:outline-none transition-all"
                />
              </div>

              <div class="md:col-span-2">
                <label class="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">Country</label>
                <input
                  type="text"
                  placeholder="United States"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  class="w-full px-4 py-2.5 rounded-xl text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-white/5 focus:border-brand-500/30 focus:outline-none transition-all"
                />
              </div>
            </div>

            <div class="pt-6 border-t border-slate-100 dark:border-white/5 flex justify-end">
              <button
                type="submit"
                class="px-6 py-3 rounded-xl bg-brand-500 hover:bg-brand-600 active:scale-95 text-white font-bold text-xs shadow-glow transition-all flex items-center gap-1.5"
              >
                <span>Continue to Payment</span>
                <ArrowRight class="h-4 w-4" />
              </button>
            </div>

          </form>
        )}

        {/* STEP 2: CREDIT CARD AUTHORIZATION */}
        {step === 2 && (
          <form onSubmit={handlePlaceOrder} class="space-y-6">
            
            <div class="border-b border-slate-100 dark:border-white/5 pb-4 mb-4">
              <h2 class="text-xl font-extrabold tracking-tight flex items-center gap-2">
                <CreditCard class="h-5 w-5 text-brand-500" />
                <span>Secure Checkout Payment</span>
              </h2>
              <p class="text-[10px] text-slate-400 mt-1">Authorized transaction masking details. Secure banking processing.</p>
            </div>

            {/* Total invoice review */}
            <div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-white/5 flex items-center justify-between text-xs mb-6">
              <div>
                <span class="text-slate-400">Total payable bill: </span>
                <span class="font-extrabold text-brand-500 text-sm">${totalPrice.toFixed(2)}</span>
              </div>
              <span class="text-[9px] font-extrabold text-slate-400 tracking-wider flex items-center gap-1">
                <ShieldCheck class="h-3.5 w-3.5 text-brand-500" /> SSL SECURE
              </span>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div class="md:col-span-3">
                <label class="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">Credit Card Number</label>
                <input
                  type="text"
                  placeholder="4111 2222 3333 4444"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                  class="w-full px-4 py-2.5 rounded-xl text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-white/5 focus:border-brand-500/30 focus:outline-none transition-all duration-300"
                />
              </div>

              <div class="md:col-span-2">
                <label class="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">Expiration Date</label>
                <input
                  type="text"
                  placeholder="MM / YY"
                  value={expiry}
                  onChange={(e) => setExpiry(e.target.value)}
                  class="w-full px-4 py-2.5 rounded-xl text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-white/5 focus:border-brand-500/30 focus:outline-none transition-all"
                />
              </div>

              <div>
                <label class="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">CVV Code</label>
                <input
                  type="password"
                  placeholder="•••"
                  maxLength="3"
                  value={cvv}
                  onChange={(e) => setCvv(e.target.value)}
                  class="w-full px-4 py-2.5 rounded-xl text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-white/5 focus:border-brand-500/30 focus:outline-none transition-all"
                />
              </div>
            </div>

            <div class="pt-6 border-t border-slate-100 dark:border-white/5 flex justify-between">
              <button
                type="button"
                onClick={() => setStep(1)}
                class="px-5 py-3 rounded-xl border border-slate-200 dark:border-white/10 hover:bg-slate-50 dark:hover:bg-slate-900/50 font-bold text-xs transition-colors flex items-center gap-1.5"
              >
                <ArrowLeft class="h-4 w-4" />
                <span>Shipping Info</span>
              </button>
              
              <button
                type="submit"
                disabled={loading}
                class="px-6 py-3 rounded-xl bg-brand-500 hover:bg-brand-600 active:scale-95 text-white font-bold text-xs shadow-glow transition-all flex items-center gap-1.5"
              >
                {loading ? (
                  <span class="animate-spin rounded-full h-4.5 w-4.5 border-t-2 border-white"></span>
                ) : (
                  <>
                    <ShieldCheck class="h-4.5 w-4.5" />
                    <span>Authorize & Place Order</span>
                  </>
                )}
              </button>
            </div>

          </form>
        )}

        {/* STEP 3: TRANSACTION SUCCESS INVOICE */}
        {step === 3 && createdOrder && (
          <div class="text-center space-y-6 animate-fade-in">
            
            <div class="h-14 w-14 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center mx-auto animate-scale">
              <CheckCircle2 class="h-8 w-8" />
            </div>

            <div>
              <h2 class="text-2xl font-extrabold tracking-tight">Purchase Confirmed!</h2>
              <p class="text-xs text-slate-400 mt-2">Thank you for your order. Your invoice receipt is prepared below.</p>
            </div>

            {/* Structured Receipt Info */}
            <div class="max-w-md mx-auto text-left rounded-2xl border border-slate-200/50 dark:border-white/5 p-6 bg-slate-50 dark:bg-slate-900/40 text-xs space-y-4">
              
              <div class="flex justify-between border-b border-slate-200/30 dark:border-white/5 pb-2.5">
                <span class="text-slate-400 font-medium">Order Number:</span>
                <span class="font-bold tracking-wider uppercase text-brand-500">{createdOrder._id}</span>
              </div>

              <div class="flex justify-between border-b border-slate-200/30 dark:border-white/5 pb-2.5">
                <span class="text-slate-400 font-medium">Billing Date:</span>
                <span class="font-bold text-slate-700 dark:text-slate-200">
                  {new Date(createdOrder.createdAt).toLocaleDateString()}
                </span>
              </div>

              <div class="border-b border-slate-200/30 dark:border-white/5 pb-2.5 space-y-1">
                <span class="text-slate-400 font-medium block">Shipping Destination:</span>
                <p class="font-bold text-slate-700 dark:text-slate-200">
                  {createdOrder.shippingAddress.address}, {createdOrder.shippingAddress.city},{' '}
                  {createdOrder.shippingAddress.postalCode}, {createdOrder.shippingAddress.country}
                </p>
              </div>

              <div class="space-y-1 border-b border-slate-200/30 dark:border-white/5 pb-2.5">
                <span class="text-slate-400 font-medium block">Invoice Items:</span>
                <div class="max-h-24 overflow-y-auto space-y-1 pr-1.5">
                  {createdOrder.orderItems.map((item, idx) => (
                    <div key={idx} class="flex justify-between text-[11px]">
                      <span class="truncate max-w-[200px] text-slate-500">{item.name} <strong class="text-slate-400 font-normal">x{item.qty}</strong></span>
                      <span class="font-bold">${(item.price * item.qty).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div class="flex justify-between font-extrabold text-sm pt-1.5">
                <span>Total Invoice:</span>
                <span class="text-brand-500">${createdOrder.totalPrice.toFixed(2)}</span>
              </div>

            </div>

            {/* Back action */}
            <div class="pt-6">
              <Link
                to="/shop"
                class="px-6 py-3 rounded-xl bg-brand-500 hover:bg-brand-600 active:scale-95 text-white font-bold text-xs shadow-glow transition-all"
              >
                Return to Shop Catalog
              </Link>
            </div>

          </div>
        )}

      </div>

    </div>
  );
};

export default Checkout;
