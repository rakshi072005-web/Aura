import React, { useState, useEffect, useContext } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Star, Heart, ShoppingCart, ArrowLeft, ShieldAlert, Award, Calendar } from 'lucide-react';
import { productService } from '../api';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(1);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [reviewError, setReviewError] = useState('');
  const [reviewSuccess, setReviewSuccess] = useState('');
  const [activeTab, setActiveTab] = useState('description');

  const { addToCart, toggleWishlist, isInWishlist } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const data = await productService.getById(id);
        setProduct(data);
      } catch (err) {
        console.error('Failed fetching product details:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id, reviewSuccess]);

  if (loading) {
    return (
      <div class="flex items-center justify-center min-h-[calc(100vh-10rem)]">
        <div class="animate-spin rounded-full h-10 w-10 border-t-2 border-brand-500"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div class="max-w-7xl mx-auto px-4 py-16 text-center space-y-4">
        <h2 class="text-2xl font-bold">Product Not Found</h2>
        <p class="text-xs text-slate-400">The product identifier does not match any current catalog files.</p>
        <Link to="/shop" class="inline-block px-5 py-2.5 bg-brand-500 rounded-xl text-xs font-bold text-white shadow-glow">
          Return to Shop Catalog
        </Link>
      </div>
    );
  }

  const loved = isInWishlist(product._id);

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    setReviewError('');
    setReviewSuccess('');

    if (!user) {
      return setReviewError('You must be signed in to submit reviews.');
    }
    if (!reviewComment.trim()) {
      return setReviewError('Please write feedback comments.');
    }

    try {
      await productService.addReview(
        product._id,
        { rating: reviewRating, comment: reviewComment },
        user.token,
        user.name
      );
      setReviewSuccess('Review published successfully!');
      setReviewComment('');
      setReviewRating(5);
    } catch (err) {
      setReviewError(err.message || 'Failed to submit review. Have you already reviewed this item?');
    }
  };

  const renderStars = (rating, size = 'h-4 w-4') => {
    const stars = [];
    const fullStars = Math.floor(rating || 0);
    const hasHalf = rating % 1 >= 0.4;
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Star
          key={i}
          class={`${size} ${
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
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
      
      {/* Back button */}
      <div>
        <Link to="/shop" class="inline-flex items-center gap-1.5 text-xs font-bold hover:text-brand-500 transition-colors">
          <ArrowLeft class="h-4 w-4" />
          <span>Back to Catalog</span>
        </Link>
      </div>

      {/* CORE INFO GRID: Image Left, Controls Right */}
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
        
        {/* Left Column: Image Center Shell */}
        <div class="rounded-3xl bg-white dark:bg-luxury-cardBg border border-slate-200/50 dark:border-white/5 p-8 flex items-center justify-center min-h-[350px] md:min-h-[450px] shadow-2xl relative">
          <div class="absolute top-4 left-4 flex gap-2">
            <span class="px-2.5 py-1 text-[9px] font-extrabold uppercase bg-brand-500/10 text-brand-400 tracking-wider rounded-full border border-brand-500/15">
              {product.category}
            </span>
          </div>

          <img
            src={product.image}
            alt={product.name}
            class="max-h-[300px] md:max-h-[380px] object-contain select-none"
          />
        </div>

        {/* Right Column: Title, Ratings, Pricing, Details, Cart triggers */}
        <div class="flex flex-col justify-between space-y-6">
          
          <div class="space-y-4">
            <h1 class="text-3xl md:text-4xl font-extrabold tracking-tight leading-tight">{product.name}</h1>
            
            {/* Stars average */}
            <div class="flex items-center gap-2">
              <div class="flex items-center">{renderStars(product.rating)}</div>
              <span class="text-xs font-extrabold text-brand-500">{Number(product.rating || 0).toFixed(1)}</span>
              <span class="text-xs text-slate-400">({product.numReviews || 0} customer reviews)</span>
            </div>

            {/* Price */}
            <div class="text-3xl font-extrabold tracking-tight pt-2">
              ${Number(product.price).toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </div>

            <p class="text-sm leading-relaxed text-slate-400 font-light pt-2">
              {product.description}
            </p>
          </div>

          {/* Cart Quantity Counter & Add button */}
          <div class="pt-6 border-t border-slate-200/50 dark:border-white/5 space-y-5">
            
            <div class="flex items-center gap-4.5">
              
              {/* Qty Selector */}
              {product.stock > 0 && (
                <div class="flex flex-col gap-1.5">
                  <span class="text-[10px] font-extrabold tracking-widest text-slate-400 uppercase">QTY</span>
                  <div class="flex items-center rounded-xl border border-slate-200 dark:border-white/5 bg-slate-50 dark:bg-slate-900/50 overflow-hidden">
                    <button
                      onClick={() => setQty((q) => Math.max(q - 1, 1))}
                      class="px-3.5 py-2 font-bold hover:bg-slate-100 dark:hover:bg-slate-900 text-xs transition-colors"
                    >
                      -
                    </button>
                    <span class="px-3 py-1 font-bold text-xs">{qty}</span>
                    <button
                      onClick={() => setQty((q) => Math.min(q + 1, product.stock))}
                      class="px-3.5 py-2 font-bold hover:bg-slate-100 dark:hover:bg-slate-900 text-xs transition-colors"
                    >
                      +
                    </button>
                  </div>
                </div>
              )}

              {/* Add to Cart CTA */}
              <div class="flex-grow flex flex-col gap-1.5">
                <span class="text-[10px] font-extrabold tracking-widest text-slate-400 uppercase">ACTIONS</span>
                <div class="flex gap-3">
                  {product.stock > 0 ? (
                    <button
                      onClick={() => addToCart(product, qty)}
                      class="flex-grow py-3 rounded-xl bg-brand-500 hover:bg-brand-600 active:scale-98 font-bold text-xs text-white shadow-glow transition-all duration-300 flex items-center justify-center gap-2"
                    >
                      <ShoppingCart class="h-4.5 w-4.5" />
                      <span>Add to Shopping Cart</span>
                    </button>
                  ) : (
                    <button
                      disabled
                      class="flex-grow py-3 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-400 dark:text-slate-600 font-extrabold text-xs cursor-not-allowed text-center"
                    >
                      Temporarily Sold Out
                    </button>
                  )}

                  {/* Wishlist toggle */}
                  <button
                    onClick={() => toggleWishlist(product)}
                    class={`p-3 rounded-xl border ${
                      loved
                        ? 'bg-rose-500/10 border-rose-500/20 text-rose-500'
                        : 'border-slate-200 dark:border-white/5 hover:bg-slate-50 dark:hover:bg-slate-900/50'
                    } active:scale-90 transition-all duration-200`}
                    title="Add to Wishlist"
                  >
                    <Heart class={`h-4.5 w-4.5 ${loved ? 'fill-rose-500' : ''}`} />
                  </button>
                </div>
              </div>

            </div>

            {/* Stock indicators */}
            <div class="flex items-center gap-2 text-xs font-semibold">
              <span class="text-slate-400">Availability:</span>
              {product.stock > 0 ? (
                <span class="text-green-500">{product.stock} Units In Stock</span>
              ) : (
                <span class="text-rose-500">Backordered</span>
              )}
            </div>

          </div>

        </div>

      </div>

      {/* DETAILED TABS: Full Description & Specifications */}
      <div class="pt-8 border-t border-slate-200/50 dark:border-white/5">
        <div class="flex gap-6 border-b border-slate-200/30 dark:border-white/5 pb-2.5 mb-6">
          <button
            onClick={() => setActiveTab('description')}
            class={`text-xs font-extrabold tracking-wider uppercase pb-2.5 relative transition-all duration-200 ${
              activeTab === 'description' ? 'text-brand-500' : 'text-slate-400 hover:text-slate-300'
            }`}
          >
            Product Overview
            {activeTab === 'description' && (
              <span class="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-500 rounded-full"></span>
            )}
          </button>
          
          <button
            onClick={() => setActiveTab('specs')}
            class={`text-xs font-extrabold tracking-wider uppercase pb-2.5 relative transition-all duration-200 ${
              activeTab === 'specs' ? 'text-brand-500' : 'text-slate-400 hover:text-slate-300'
            }`}
          >
            Technical Specifications
            {activeTab === 'specs' && (
              <span class="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-500 rounded-full"></span>
            )}
          </button>
        </div>

        {activeTab === 'description' ? (
          <div class="text-sm text-slate-400 leading-relaxed font-light space-y-4 max-w-3xl">
            <p>{product.description}</p>
            <p>Every Aura product undergoes a rigorous testing verification process, ensuring premium hardware acoustics, durable switches, ergonomic spine protection, and beautiful luxury physical form models.</p>
          </div>
        ) : (
          <div class="max-w-xl bg-white dark:bg-luxury-cardBg border border-slate-200/50 dark:border-white/5 rounded-2xl overflow-hidden shadow-lg">
            <table class="w-full text-xs text-left">
              <tbody>
                <tr class="border-b border-slate-100 dark:border-white/5">
                  <th class="px-4 py-3 bg-slate-50 dark:bg-slate-900/30 font-bold w-1/3">Category</th>
                  <td class="px-4 py-3 text-slate-400">{product.category}</td>
                </tr>
                <tr class="border-b border-slate-100 dark:border-white/5">
                  <th class="px-4 py-3 bg-slate-50 dark:bg-slate-900/30 font-bold w-1/3">Stock Status</th>
                  <td class="px-4 py-3 text-slate-400">{product.stock > 0 ? 'Verified In-Stock' : 'Sold Out'}</td>
                </tr>
                <tr class="border-b border-slate-100 dark:border-white/5">
                  <th class="px-4 py-3 bg-slate-50 dark:bg-slate-900/30 font-bold w-1/3">Warranty</th>
                  <td class="px-4 py-3 text-slate-400">2-Year Elite Hardware Guarantee</td>
                </tr>
                <tr>
                  <th class="px-4 py-3 bg-slate-50 dark:bg-slate-900/30 font-bold w-1/3">Shipping Category</th>
                  <td class="px-4 py-3 text-slate-400">Auto-eligible for Free Global Delivery</td>
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* DYNAMIC REVIEWS SECTION */}
      <div class="pt-12 border-t border-slate-200/50 dark:border-white/5">
        <h2 class="text-xl font-bold tracking-tight mb-8">Customer Reviews ({product.reviews.length || 0})</h2>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-10">
          
          {/* Review List Left */}
          <div class="lg:col-span-2 space-y-5">
            {product.reviews.length === 0 ? (
              <div class="p-6 rounded-2xl bg-white dark:bg-luxury-cardBg border border-slate-200/50 dark:border-white/5 text-center text-slate-400 text-xs py-10 font-medium">
                No reviews yet. Be the first to purchase and review this item!
              </div>
            ) : (
              <div class="space-y-4">
                {product.reviews.map((rev) => (
                  <div
                    key={rev._id}
                    class="p-5 rounded-2xl bg-white dark:bg-luxury-cardBg border border-slate-200/50 dark:border-white/5 space-y-3.5 shadow-md"
                  >
                    <div class="flex items-center justify-between">
                      <div>
                        <h4 class="font-bold text-xs">{rev.name}</h4>
                        <div class="flex items-center mt-1">{renderStars(rev.rating, 'h-3 w-3')}</div>
                      </div>
                      <span class="text-[10px] text-slate-400 flex items-center gap-1">
                        <Calendar class="h-3 w-3" />
                        {new Date(rev.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <p class="text-xs text-slate-400 font-light leading-relaxed">{rev.comment}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Add Review Form Right */}
          <div class="lg:col-span-1">
            <div class="p-6 rounded-2xl bg-white dark:bg-luxury-cardBg border border-slate-200/50 dark:border-white/5 space-y-6 shadow-xl sticky top-24">
              
              <div class="border-b border-slate-100 dark:border-white/5 pb-3">
                <h3 class="font-bold text-sm">Write a Customer Review</h3>
                <p class="text-[10px] text-slate-400 mt-1">Share your feedback on the product acoustics & aesthetics</p>
              </div>

              {reviewError && (
                <div class="p-3 rounded-xl text-[11px] font-semibold bg-rose-500/10 border border-rose-500/20 text-rose-500">
                  {reviewError}
                </div>
              )}
              {reviewSuccess && (
                <div class="p-3 rounded-xl text-[11px] font-semibold bg-green-500/10 border border-green-500/20 text-green-500">
                  {reviewSuccess}
                </div>
              )}

              {user ? (
                <form onSubmit={handleReviewSubmit} class="space-y-4">
                  
                  {/* Star Rating Select */}
                  <div class="space-y-2">
                    <label class="block text-[10px] font-extrabold uppercase tracking-widest text-slate-400">Score Rating</label>
                    <div class="flex items-center gap-1.5">
                      {[1, 2, 3, 4, 5].map((starsNum) => (
                        <button
                          key={starsNum}
                          type="button"
                          onClick={() => setReviewRating(starsNum)}
                          class="p-0.5 hover:scale-110 transition-transform"
                        >
                          <Star
                            class={`h-5 w-5 ${
                              starsNum <= reviewRating
                                ? 'fill-amber-400 text-amber-400'
                                : 'text-slate-300 dark:text-slate-700'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Comment */}
                  <div class="space-y-2">
                    <label class="block text-[10px] font-extrabold uppercase tracking-widest text-slate-400">Comments</label>
                    <textarea
                      placeholder="What was your visual and hardware experience?"
                      rows="4"
                      value={reviewComment}
                      onChange={(e) => setReviewComment(e.target.value)}
                      class="w-full px-3 py-2.5 rounded-xl text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-white/5 focus:border-brand-500/30 focus:outline-none transition-all"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    class="w-full py-2.5 rounded-xl bg-brand-500 hover:bg-brand-600 font-bold text-xs text-white shadow-glow transition-all"
                  >
                    Publish Review
                  </button>

                </form>
              ) : (
                <div class="text-center py-6 border border-dashed border-slate-200 dark:border-white/10 rounded-xl space-y-3">
                  <ShieldAlert class="h-8 w-8 text-amber-500 mx-auto animate-bounce" />
                  <p class="text-xs text-slate-400 max-w-[200px] mx-auto leading-relaxed">Please register or sign in to rate products.</p>
                  <Link
                    to={`/login?redirect=/product/${product._id}`}
                    class="inline-block px-4 py-2 bg-brand-500/10 hover:bg-brand-500/20 text-brand-500 text-[11px] font-extrabold rounded-lg transition-all"
                  >
                    Sign In
                  </Link>
                </div>
              )}

            </div>
          </div>

        </div>

      </div>

    </div>
  );
};

export default ProductDetail;
