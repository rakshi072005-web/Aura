// Aura Store Dual-Mode API Manager
// Auto-detects if the backend Node/Express server is running.
// If offline, seamlessly emulates full authentication, cart orders, and admin CRUD in LocalStorage.

const API_BASE = 'http://localhost:5000/api';
let useLocalEmulation = true;

// Mock database initial structures
const INITIAL_PRODUCTS = [
  {
    _id: 'prod_1',
    name: 'Aura SoundScape Pro Headphones',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80',
    description: 'Experience pure audio luxury with active hybrid noise cancellation, 40-hour high-fidelity battery life, plush custom memory foam cups, and rich bronze hardware details.',
    category: 'Audio',
    price: 299.99,
    stock: 15,
    rating: 4.8,
    numReviews: 2,
    reviews: [
      {
        _id: 'rev_1',
        name: 'Emily Davis',
        rating: 5,
        comment: 'Absolutely stunning design and crystal-clear sound. Best headphones I have ever owned.',
        createdAt: '2026-05-27T10:00:00.000Z'
      },
      {
        _id: 'rev_2',
        name: 'Michael Miller',
        rating: 4.6,
        comment: 'Super comfortable for long hours. The design is gorgeous.',
        createdAt: '2026-05-27T12:00:00.000Z'
      }
    ]
  },
  {
    _id: 'prod_2',
    name: 'Aura Horizon AMOLED Smartwatch',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80',
    description: 'Modern circular smartwatch engineered with a crystal-clear AMOLED display, real-time advanced cardiovascular metrics, bespoke designer watch faces, and week-long battery lifespan.',
    category: 'Wearables',
    price: 199.99,
    stock: 8,
    rating: 4.5,
    numReviews: 1,
    reviews: [
      {
        _id: 'rev_3',
        name: 'Sarah Connor',
        rating: 4.5,
        comment: 'Very sleek. The battery actually lasts a full week and the screen brightness is excellent.',
        createdAt: '2026-05-27T14:00:00.000Z'
      }
    ]
  },
  {
    _id: 'prod_3',
    name: 'Aura ClickModern Mechanical Keyboard',
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&auto=format&fit=crop&q=80',
    description: 'Tenkeyless aesthetic mechanical keyboard loaded with hot-swappable linear switches, retro-modern sage green keycaps, custom dampening foam, and a gorgeous amber glow backdrop.',
    category: 'Accessories',
    price: 149.99,
    stock: 12,
    rating: 4.9,
    numReviews: 1,
    reviews: [
      {
        _id: 'rev_4',
        name: 'Lucas Graham',
        rating: 5,
        comment: 'The clicking is incredibly satisfying. The keycaps fit my desktop setup perfectly!',
        createdAt: '2026-05-28T09:00:00.000Z'
      }
    ]
  },
  {
    _id: 'prod_4',
    name: 'Aura Nova Neon Bluetooth Speaker',
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&auto=format&fit=crop&q=80',
    description: 'Futuristic wireless portable speaker providing 360-degree deep acoustic projection, vibrant custom LED neon rings that sync to your music, and IPX7 rugged waterproof protection.',
    category: 'Audio',
    price: 89.99,
    stock: 20,
    rating: 4.2,
    numReviews: 0,
    reviews: []
  },
  {
    _id: 'prod_5',
    name: 'Aura SpineAlign Ergonomic Chair',
    image: 'https://images.unsplash.com/photo-1505797149-43b0069ec26b?w=600&auto=format&fit=crop&q=80',
    description: 'Luxury office desk chair crafted for ultimate productivity. Features fully adjustable lumbar alignment, breathable premium mesh, smooth gliding casters, and elegant matte-black frame.',
    category: 'Furniture',
    price: 449.99,
    stock: 5,
    rating: 4.7,
    numReviews: 1,
    reviews: [
      {
        _id: 'rev_5',
        name: 'Jordan Belfort',
        rating: 5,
        comment: 'My lower back pain disappeared after a week. Absolutely worth the investment.',
        createdAt: '2026-05-26T15:00:00.000Z'
      }
    ]
  },
  {
    _id: 'prod_6',
    name: 'Aura StudioStream Creator Microphone',
    image: 'https://images.unsplash.com/photo-1590608897129-79da98d15969?w=600&auto=format&fit=crop&q=80',
    description: 'Professional condenser USB microphone designed for creators. Features multiple polar patterns, an integrated custom pop filter, and a premium solid metal stand.',
    category: 'Audio',
    price: 129.99,
    stock: 10,
    rating: 0,
    numReviews: 0,
    reviews: []
  }
];

const INITIAL_USERS = [
  {
    _id: 'user_admin',
    name: 'Admin User',
    email: 'admin@aura.com',
    password: 'password123',
    isAdmin: true
  },
  {
    _id: 'user_customer',
    name: 'John Doe',
    email: 'john@aura.com',
    password: 'password123',
    isAdmin: false
  }
];

// Initialize LocalStorage DB if empty
const initializeLocalStorage = () => {
  if (!localStorage.getItem('aura_products')) {
    localStorage.setItem('aura_products', JSON.stringify(INITIAL_PRODUCTS));
  }
  if (!localStorage.getItem('aura_users')) {
    localStorage.setItem('aura_users', JSON.stringify(INITIAL_USERS));
  }
  if (!localStorage.getItem('aura_orders')) {
    localStorage.setItem('aura_orders', JSON.stringify([]));
  }
};

initializeLocalStorage();

// Check if Node server is active
export const checkServerStatus = async () => {
  try {
    const res = await fetch(`${API_BASE}/status`, { signal: AbortSignal.timeout(1500) });
    if (res.ok) {
      useLocalEmulation = false;
      console.log('🔌 Aura API online: Connecting to Express Backend server.');
      return { online: true, mode: 'Server' };
    }
  } catch (err) {
    useLocalEmulation = true;
    console.log('📡 Aura API offline: Seamlessly running in Client Emulation mode.');
  }
  return { online: false, mode: 'Client-Emulation' };
};

// Check status on startup
checkServerStatus();

// Helper: Get token auth headers
const getAuthHeaders = (token) => ({
  'Content-Type': 'application/json',
  Authorization: token ? `Bearer ${token}` : '',
});

// ==========================================
// 1. AUTHENTICATION SERVICES
// ==========================================
export const authService = {
  login: async (email, password) => {
    if (!useLocalEmulation) {
      try {
        const res = await fetch(`${API_BASE}/users/login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || 'Login failed');
        return data;
      } catch (err) {
        console.warn('API error, falling back to local auth:', err.message);
      }
    }

    // Local Emulation
    const users = JSON.parse(localStorage.getItem('aura_users'));
    const user = users.find((u) => u.email === email && u.password === password);
    if (!user) throw new Error('Invalid email or password');

    return {
      _id: user._id,
      name: user.name,
      email: user.email,
      isAdmin: user.isAdmin,
      token: `mock_jwt_token_${user._id}`,
    };
  },

  register: async (name, email, password) => {
    if (!useLocalEmulation) {
      try {
        const res = await fetch(`${API_BASE}/users`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email, password }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || 'Registration failed');
        return data;
      } catch (err) {
        console.warn('API error, falling back to local register:', err.message);
      }
    }

    // Local Emulation
    const users = JSON.parse(localStorage.getItem('aura_users'));
    if (users.some((u) => u.email === email)) {
      throw new Error('User already exists');
    }

    const newUser = {
      _id: `user_${Date.now()}`,
      name,
      email,
      password,
      isAdmin: false,
    };

    users.push(newUser);
    localStorage.setItem('aura_users', JSON.stringify(users));

    return {
      _id: newUser._id,
      name: newUser.name,
      email: newUser.email,
      isAdmin: newUser.isAdmin,
      token: `mock_jwt_token_${newUser._id}`,
    };
  },
};

// ==========================================
// 2. PRODUCT SERVICES (CRUD)
// ==========================================
export const productService = {
  getAll: async (filters = {}) => {
    const { category, search, sort, minPrice, maxPrice } = filters;

    if (!useLocalEmulation) {
      try {
        const queryParams = new URLSearchParams();
        if (category) queryParams.append('category', category);
        if (search) queryParams.append('search', search);
        if (sort) queryParams.append('sort', sort);
        if (minPrice) queryParams.append('minPrice', minPrice);
        if (maxPrice) queryParams.append('maxPrice', maxPrice);

        const res = await fetch(`${API_BASE}/products?${queryParams.toString()}`);
        const data = await res.json();
        if (res.ok) return data;
      } catch (err) {
        console.warn('API error, falling back to local products list:', err.message);
      }
    }

    // Local Emulation
    let products = JSON.parse(localStorage.getItem('aura_products')) || [];

    if (category && category !== 'All') {
      products = products.filter((p) => p.category.toLowerCase() === category.toLowerCase());
    }

    if (search) {
      const term = search.toLowerCase();
      products = products.filter(
        (p) => p.name.toLowerCase().includes(term) || p.description.toLowerCase().includes(term)
      );
    }

    if (minPrice) {
      products = products.filter((p) => p.price >= Number(minPrice));
    }
    if (maxPrice) {
      products = products.filter((p) => p.price <= Number(maxPrice));
    }

    if (sort) {
      if (sort === 'priceAsc') {
        products.sort((a, b) => a.price - b.price);
      } else if (sort === 'priceDesc') {
        products.sort((a, b) => b.price - a.price);
      } else if (sort === 'rating') {
        products.sort((a, b) => b.rating - a.rating);
      } else if (sort === 'newest') {
        products.sort((a, b) => b._id.localeCompare(a._id));
      }
    }

    return products;
  },

  getById: async (id) => {
    if (!useLocalEmulation) {
      try {
        const res = await fetch(`${API_BASE}/products/${id}`);
        const data = await res.json();
        if (res.ok) return data;
      } catch (err) {
        console.warn('API error, falling back to local product details:', err.message);
      }
    }

    // Local Emulation
    const products = JSON.parse(localStorage.getItem('aura_products')) || [];
    const product = products.find((p) => p._id === id);
    if (!product) throw new Error('Product not found');
    return product;
  },

  create: async (productData, token) => {
    if (!useLocalEmulation) {
      try {
        const res = await fetch(`${API_BASE}/products`, {
          method: 'POST',
          headers: getAuthHeaders(token),
          body: JSON.stringify(productData),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || 'Create product failed');
        return data;
      } catch (err) {
        console.warn('API error, falling back to local create product:', err.message);
      }
    }

    // Local Emulation
    const products = JSON.parse(localStorage.getItem('aura_products')) || [];
    
    // Auto pull custom stock image links based on category
    let customImage = productData.image || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600';
    if (!productData.image || productData.image.includes('placeholder')) {
      if (productData.category.toLowerCase() === 'audio') {
        customImage = 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600';
      } else if (productData.category.toLowerCase() === 'wearables') {
        customImage = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600';
      } else {
        customImage = 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600';
      }
    }

    const newProduct = {
      _id: `prod_${Date.now()}`,
      name: productData.name,
      price: Number(productData.price),
      description: productData.description,
      image: customImage,
      category: productData.category,
      stock: Number(productData.stock),
      rating: 0,
      numReviews: 0,
      reviews: []
    };

    products.push(newProduct);
    localStorage.setItem('aura_products', JSON.stringify(products));
    return newProduct;
  },

  update: async (id, productData, token) => {
    if (!useLocalEmulation) {
      try {
        const res = await fetch(`${API_BASE}/products/${id}`, {
          method: 'PUT',
          headers: getAuthHeaders(token),
          body: JSON.stringify(productData),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || 'Update product failed');
        return data;
      } catch (err) {
        console.warn('API error, falling back to local update product:', err.message);
      }
    }

    // Local Emulation
    const products = JSON.parse(localStorage.getItem('aura_products')) || [];
    const index = products.findIndex((p) => p._id === id);
    if (index === -1) throw new Error('Product not found');

    products[index] = {
      ...products[index],
      name: productData.name || products[index].name,
      price: productData.price !== undefined ? Number(productData.price) : products[index].price,
      description: productData.description || products[index].description,
      image: productData.image || products[index].image,
      category: productData.category || products[index].category,
      stock: productData.stock !== undefined ? Number(productData.stock) : products[index].stock,
    };

    localStorage.setItem('aura_products', JSON.stringify(products));
    return products[index];
  },

  delete: async (id, token) => {
    if (!useLocalEmulation) {
      try {
        const res = await fetch(`${API_BASE}/products/${id}`, {
          method: 'DELETE',
          headers: getAuthHeaders(token),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || 'Delete product failed');
        return data;
      } catch (err) {
        console.warn('API error, falling back to local delete product:', err.message);
      }
    }

    // Local Emulation
    let products = JSON.parse(localStorage.getItem('aura_products')) || [];
    products = products.filter((p) => p._id !== id);
    localStorage.setItem('aura_products', JSON.stringify(products));
    return { success: true };
  },

  addReview: async (id, reviewData, token, userName) => {
    if (!useLocalEmulation) {
      try {
        const res = await fetch(`${API_BASE}/products/${id}/reviews`, {
          method: 'POST',
          headers: getAuthHeaders(token),
          body: JSON.stringify(reviewData),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || 'Add review failed');
        return data;
      } catch (err) {
        console.warn('API error, falling back to local review add:', err.message);
      }
    }

    // Local Emulation
    const products = JSON.parse(localStorage.getItem('aura_products')) || [];
    const index = products.findIndex((p) => p._id === id);
    if (index === -1) throw new Error('Product not found');

    const newReview = {
      _id: `rev_${Date.now()}`,
      name: userName || 'Anonymous Client',
      rating: Number(reviewData.rating),
      comment: reviewData.comment,
      createdAt: new Date().toISOString(),
    };

    products[index].reviews.push(newReview);
    products[index].numReviews = products[index].reviews.length;
    products[index].rating =
      products[index].reviews.reduce((acc, item) => item.rating + acc, 0) /
      products[index].reviews.length;

    localStorage.setItem('aura_products', JSON.stringify(products));
    return products[index];
  },
};

// ==========================================
// 3. ORDER SERVICES
// ==========================================
export const orderService = {
  create: async (orderData, token) => {
    if (!useLocalEmulation) {
      try {
        const res = await fetch(`${API_BASE}/orders`, {
          method: 'POST',
          headers: getAuthHeaders(token),
          body: JSON.stringify(orderData),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || 'Order creation failed');
        return data;
      } catch (err) {
        console.warn('API error, falling back to local order create:', err.message);
      }
    }

    // Local Emulation
    const orders = JSON.parse(localStorage.getItem('aura_orders')) || [];
    const products = JSON.parse(localStorage.getItem('aura_products')) || [];

    // Deduct stock
    for (const item of orderData.orderItems) {
      const pIndex = products.findIndex((p) => p._id === item.product);
      if (pIndex !== -1) {
        if (products[pIndex].stock < item.qty) {
          throw new Error(`Insufficient stock for product: ${products[pIndex].name}`);
        }
        products[pIndex].stock -= item.qty;
      }
    }

    const newOrder = {
      _id: `order_${Date.now()}`,
      ...orderData,
      isPaid: true,
      paidAt: new Date().toISOString(),
      createdAt: new Date().toISOString(),
    };

    orders.push(newOrder);
    localStorage.setItem('aura_orders', JSON.stringify(orders));
    localStorage.setItem('aura_products', JSON.stringify(products)); // save deducted stocks
    return newOrder;
  },

  getMyOrders: async (token, userId) => {
    if (!useLocalEmulation) {
      try {
        const res = await fetch(`${API_BASE}/orders/myorders`, {
          headers: getAuthHeaders(token),
        });
        const data = await res.json();
        if (res.ok) return data;
      } catch (err) {
        console.warn('API error, falling back to local user orders:', err.message);
      }
    }

    // Local Emulation
    const orders = JSON.parse(localStorage.getItem('aura_orders')) || [];
    return orders.filter((o) => o.user === userId);
  },

  getAll: async (token) => {
    if (!useLocalEmulation) {
      try {
        const res = await fetch(`${API_BASE}/orders`, {
          headers: getAuthHeaders(token),
        });
        const data = await res.json();
        if (res.ok) return data;
      } catch (err) {
        console.warn('API error, falling back to local admin orders list:', err.message);
      }
    }

    // Local Emulation
    return JSON.parse(localStorage.getItem('aura_orders')) || [];
  },
};

export const getEmulationMode = () => useLocalEmulation;
export const forceEmulation = (val) => {
  useLocalEmulation = val;
};
