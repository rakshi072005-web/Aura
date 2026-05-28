import React, { createContext, useState, useEffect } from 'react';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [wishlist, setWishlist] = useState([]);

  // Load from local storage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('aura_cart');
    if (savedCart) {
      setCartItems(JSON.parse(savedCart));
    }
    const savedWish = localStorage.getItem('aura_wishlist');
    if (savedWish) {
      setWishlist(JSON.parse(savedWish));
    }
  }, []);

  // Sync cart storage
  useEffect(() => {
    localStorage.setItem('aura_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  // Sync wishlist storage
  useEffect(() => {
    localStorage.setItem('aura_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  // Invoice calculations
  const itemsPrice = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);
  const shippingPrice = itemsPrice === 0 ? 0 : itemsPrice > 150 ? 0 : 15.0; // Free shipping over $150
  const taxPrice = itemsPrice * 0.08; // 8% sales tax
  const totalPrice = itemsPrice + shippingPrice + taxPrice;
  const freeShippingThreshold = 150.0;
  const freeShippingProgress = Math.min((itemsPrice / freeShippingThreshold) * 100, 100);

  const addToCart = (product, qty = 1) => {
    setCartItems((prev) => {
      const existItem = prev.find((x) => x.product === product._id);
      if (existItem) {
        // Limit to available stock
        const newQty = Math.min(existItem.qty + qty, product.stock);
        return prev.map((x) =>
          x.product === product._id ? { ...x, qty: newQty } : x
        );
      } else {
        return [
          ...prev,
          {
            product: product._id,
            name: product.name,
            image: product.image,
            price: product.price,
            stock: product.stock,
            qty: Math.min(qty, product.stock),
          },
        ];
      }
    });
  };

  const removeFromCart = (productId) => {
    setCartItems((prev) => prev.filter((x) => x.product !== productId));
  };

  const updateCartQty = (productId, qty) => {
    setCartItems((prev) =>
      prev.map((x) => (x.product === productId ? { ...x, qty: Number(qty) } : x))
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  // Wishlist actions
  const toggleWishlist = (product) => {
    setWishlist((prev) => {
      const exist = prev.find((x) => x._id === product._id);
      if (exist) {
        return prev.filter((x) => x._id !== product._id);
      } else {
        return [...prev, product];
      }
    });
  };

  const isInWishlist = (productId) => {
    return wishlist.some((x) => x._id === productId);
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        wishlist,
        itemsPrice,
        shippingPrice,
        taxPrice,
        totalPrice,
        freeShippingProgress,
        freeShippingThreshold,
        addToCart,
        removeFromCart,
        updateCartQty,
        clearCart,
        toggleWishlist,
        isInWishlist,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
