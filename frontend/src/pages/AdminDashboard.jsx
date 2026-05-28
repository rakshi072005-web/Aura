import React, { useState, useEffect, useContext } from 'react';
import { Settings, Plus, Edit2, Trash2, DollarSign, ShoppingBag, Box, Database, RefreshCw, X, ShieldAlert } from 'lucide-react';
import { productService, orderService } from '../api';
import { AuthContext } from '../context/AuthContext';

const AdminDashboard = () => {
  const { user } = useContext(AuthContext);

  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('products');
  const [crudError, setCrudError] = useState('');
  const [crudSuccess, setCrudSuccess] = useState('');

  // Modals States
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [targetProduct, setTargetProduct] = useState(null);

  // Form inputs
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Audio');
  const [stock, setStock] = useState('');
  const [image, setImage] = useState('');

  const refreshData = async () => {
    setLoading(true);
    setCrudError('');
    try {
      const fetchedProds = await productService.getAll();
      setProducts(fetchedProds);
      
      const fetchedOrders = await orderService.getAll(user.token);
      setOrders(fetchedOrders);
    } catch (err) {
      setCrudError('Failed fetching records from active DB engine.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshData();
  }, []);

  // Modal resets
  const openCreateModal = () => {
    setName('');
    setPrice('');
    setDescription('');
    setCategory('Audio');
    setStock('');
    setImage('');
    setCrudError('');
    setIsCreateModalOpen(true);
  };

  const openEditModal = (prod) => {
    setTargetProduct(prod);
    setName(prod.name);
    setPrice(prod.price);
    setDescription(prod.description);
    setCategory(prod.category);
    setStock(prod.stock);
    setImage(prod.image);
    setCrudError('');
    setIsEditModalOpen(true);
  };

  // CRUD: Create Product Action
  const handleCreateProduct = async (e) => {
    e.preventDefault();
    setCrudError('');
    setCrudSuccess('');

    if (!name || !price || !description || !stock) {
      return setCrudError('Please fill in all requested fields');
    }

    try {
      await productService.create(
        { name, price: Number(price), description, category, stock: Number(stock), image },
        user.token
      );
      setCrudSuccess(`Product "${name}" launched successfully!`);
      setIsCreateModalOpen(false);
      refreshData();
    } catch (err) {
      setCrudError(err.message || 'Creation rejected by database.');
    }
  };

  // CRUD: Update Product Action
  const handleUpdateProduct = async (e) => {
    e.preventDefault();
    setCrudError('');
    setCrudSuccess('');

    if (!name || !price || !description || !stock) {
      return setCrudError('Please fill in all requested fields');
    }

    try {
      await productService.update(
        targetProduct._id,
        { name, price: Number(price), description, category, stock: Number(stock), image },
        user.token
      );
      setCrudSuccess(`Product details for "${name}" updated successfully!`);
      setIsEditModalOpen(false);
      refreshData();
    } catch (err) {
      setCrudError(err.message || 'Update rejected by database.');
    }
  };

  // CRUD: Delete Product Action
  const handleDeleteProduct = async (id, name) => {
    if (!window.confirm(`Are you absolutely sure you want to delete product "${name}"?`)) {
      return;
    }
    setCrudError('');
    setCrudSuccess('');

    try {
      await productService.delete(id, user.token);
      setCrudSuccess(`Product "${name}" removed successfully.`);
      refreshData();
    } catch (err) {
      setCrudError(err.message || 'Deletion rejected by database.');
    }
  };

  // Analytics Metrics summaries
  const totalRevenue = orders.reduce((acc, order) => acc + order.totalPrice, 0);
  const totalSalesUnits = orders.reduce((acc, order) => 
    acc + order.orderItems.reduce((sum, item) => sum + item.qty, 0), 0
  );

  return (
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 min-h-[calc(100vh-10rem)]">
      
      {/* 1. Header portal title */}
      <div class="flex flex-col sm:flex-row sm:items-end justify-between border-b border-slate-200 dark:border-white/5 pb-6 mb-8 gap-4">
        <div>
          <span class="text-[10px] font-extrabold tracking-widest text-brand-500 uppercase flex items-center gap-1.5">
            <Settings class="h-3 w-3" /> SECURITY GATEWAY
          </span>
          <h1 class="text-3xl font-extrabold tracking-tight mt-1">Admin Control Dashboard</h1>
        </div>

        <button
          onClick={refreshData}
          class="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-white/5 rounded-xl hover:bg-slate-100 transition-colors"
        >
          <RefreshCw class="h-3.5 w-3.5" />
          <span>Refresh Database</span>
        </button>
      </div>

      {crudSuccess && (
        <div class="mb-6 p-4 rounded-2xl text-xs font-semibold bg-green-500/10 border border-green-500/20 text-green-500 animate-fade-in">
          {crudSuccess}
        </div>
      )}
      {crudError && (
        <div class="mb-6 p-4 rounded-2xl text-xs font-semibold bg-rose-500/10 border border-rose-500/20 text-rose-500 animate-fade-in">
          {crudError}
        </div>
      )}

      {/* 2. STATS ANALYTICS HUD CARDS */}
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <div class="p-6 rounded-2xl bg-white dark:bg-luxury-cardBg border border-slate-200/50 dark:border-white/5 shadow-md flex items-center gap-4">
          <div class="p-3 bg-brand-500/10 rounded-xl text-brand-500">
            <DollarSign class="h-6 w-6" />
          </div>
          <div>
            <span class="text-[10px] font-bold text-slate-400 uppercase">Gross Revenue</span>
            <h3 class="text-xl font-extrabold mt-0.5">${totalRevenue.toFixed(2)}</h3>
          </div>
        </div>

        <div class="p-6 rounded-2xl bg-white dark:bg-luxury-cardBg border border-slate-200/50 dark:border-white/5 shadow-md flex items-center gap-4">
          <div class="p-3 bg-brand-500/10 rounded-xl text-brand-500">
            <ShoppingBag class="h-6 w-6" />
          </div>
          <div>
            <span class="text-[10px] font-bold text-slate-400 uppercase">Orders Processed</span>
            <h3 class="text-xl font-extrabold mt-0.5">{orders.length} Purchases</h3>
          </div>
        </div>

        <div class="p-6 rounded-2xl bg-white dark:bg-luxury-cardBg border border-slate-200/50 dark:border-white/5 shadow-md flex items-center gap-4">
          <div class="p-3 bg-brand-500/10 rounded-xl text-brand-500">
            <Box class="h-6 w-6" />
          </div>
          <div>
            <span class="text-[10px] font-bold text-slate-400 uppercase">Units Dispatched</span>
            <h3 class="text-xl font-extrabold mt-0.5">{totalSalesUnits} Units</h3>
          </div>
        </div>

        <div class="p-6 rounded-2xl bg-white dark:bg-luxury-cardBg border border-slate-200/50 dark:border-white/5 shadow-md flex items-center gap-4">
          <div class="p-3 bg-brand-500/10 rounded-xl text-brand-500">
            <Database class="h-6 w-6" />
          </div>
          <div>
            <span class="text-[10px] font-bold text-slate-400 uppercase">Active Catalog</span>
            <h3 class="text-xl font-extrabold mt-0.5">{products.length} Products</h3>
          </div>
        </div>
      </div>

      {/* 3. SWITCH TAB DIRECTORIES */}
      <div class="flex gap-4 border-b border-slate-200/30 dark:border-white/5 pb-2.5 mb-8">
        <button
          onClick={() => setActiveTab('products')}
          class={`text-xs font-extrabold tracking-wider uppercase pb-2.5 relative transition-all ${
            activeTab === 'products' ? 'text-brand-500' : 'text-slate-400 hover:text-slate-300'
          }`}
        >
          Product Management
          {activeTab === 'products' && (
            <span class="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-500 rounded-full"></span>
          )}
        </button>
        
        <button
          onClick={() => setActiveTab('orders')}
          class={`text-xs font-extrabold tracking-wider uppercase pb-2.5 relative transition-all ${
            activeTab === 'orders' ? 'text-brand-500' : 'text-slate-400 hover:text-slate-300'
          }`}
        >
          Customer Checkout Invoices
          {activeTab === 'orders' && (
            <span class="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-500 rounded-full"></span>
          )}
        </button>
      </div>

      {/* PRODUCTS TAB GRID */}
      {activeTab === 'products' && (
        <div class="space-y-6 animate-fade-in">
          
          <div class="flex justify-between items-center">
            <h2 class="text-md font-extrabold tracking-tight">Active Stock Listings ({products.length})</h2>
            <button
              onClick={openCreateModal}
              class="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-brand-500 hover:bg-brand-600 active:scale-95 text-white text-xs font-bold shadow-glow transition-all"
            >
              <Plus class="h-4 w-4" />
              <span>Launch New Product</span>
            </button>
          </div>

          {loading ? (
            <div class="h-40 rounded-3xl bg-white dark:bg-luxury-cardBg border border-slate-100 dark:border-white/5 animate-pulse flex items-center justify-center">
              <span class="text-xs text-slate-400">Loading catalog registers...</span>
            </div>
          ) : products.length === 0 ? (
            <div class="p-10 text-center rounded-3xl bg-white dark:bg-luxury-cardBg border border-slate-200/50 dark:border-white/5 text-slate-400 text-xs font-medium">
              No products found in DB. Try refreshing or launch a new sample product.
            </div>
          ) : (
            <div class="bg-white dark:bg-luxury-cardBg border border-slate-200/50 dark:border-white/5 rounded-3xl overflow-hidden shadow-xl overflow-x-auto">
              <table class="w-full text-xs text-left">
                <thead class="bg-slate-50 dark:bg-slate-900/50 text-[10px] font-extrabold uppercase tracking-widest text-slate-400 border-b border-slate-100 dark:border-white/5">
                  <tr>
                    <th class="px-6 py-4">Product Info</th>
                    <th class="px-6 py-4">Category</th>
                    <th class="px-6 py-4">Price</th>
                    <th class="px-6 py-4">Stock Units</th>
                    <th class="px-6 py-4 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100 dark:divide-white/5">
                  {products.map((prod) => (
                    <tr key={prod._id} class="hover:bg-slate-50/50 dark:hover:bg-slate-950/20 transition-colors">
                      <td class="px-6 py-4 flex items-center gap-4">
                        <div class="h-12 w-12 bg-slate-100 dark:bg-slate-900 rounded-xl p-1 flex items-center justify-center flex-shrink-0">
                          <img src={prod.image} alt={prod.name} class="max-h-full max-w-full object-contain" />
                        </div>
                        <div>
                          <p class="font-extrabold text-sm text-slate-700 dark:text-slate-200 line-clamp-1">{prod.name}</p>
                          <p class="text-[10px] text-slate-400 truncate max-w-sm mt-0.5">{prod.description}</p>
                        </div>
                      </td>
                      <td class="px-6 py-4 font-bold text-slate-400 uppercase tracking-widest text-[9px]">
                        {prod.category}
                      </td>
                      <td class="px-6 py-4 font-extrabold text-slate-700 dark:text-slate-200">
                        ${Number(prod.price).toFixed(2)}
                      </td>
                      <td class="px-6 py-4">
                        <span class={`font-bold px-2 py-0.5 rounded text-[10px] ${
                          prod.stock === 0
                            ? 'bg-rose-500/10 text-rose-500'
                            : prod.stock <= 3
                            ? 'bg-amber-500/10 text-amber-500'
                            : 'bg-green-500/10 text-green-500'
                        }`}>
                          {prod.stock === 0 ? 'Out of Stock' : `${prod.stock} Units`}
                        </span>
                      </td>
                      <td class="px-6 py-4 text-center">
                        <div class="flex items-center justify-center gap-3">
                          <button
                            onClick={() => openEditModal(prod)}
                            class="p-2 rounded-xl text-brand-500 hover:bg-brand-500/10 active:scale-90 transition-all"
                            title="Edit Product"
                          >
                            <Edit2 class="h-4.5 w-4.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteProduct(prod._id, prod.name)}
                            class="p-2 rounded-xl text-rose-500 hover:bg-rose-500/10 active:scale-90 transition-all"
                            title="Delete Product"
                          >
                            <Trash2 class="h-4.5 w-4.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

        </div>
      )}

      {/* ORDERS TAB PANEL */}
      {activeTab === 'orders' && (
        <div class="space-y-6 animate-fade-in">
          
          <h2 class="text-md font-extrabold tracking-tight">Checkout Invoices Logged ({orders.length})</h2>

          {loading ? (
            <div class="h-40 rounded-3xl bg-white dark:bg-luxury-cardBg border border-slate-100 dark:border-white/5 animate-pulse flex items-center justify-center">
              <span class="text-xs text-slate-400">Loading invoice registers...</span>
            </div>
          ) : orders.length === 0 ? (
            <div class="p-10 text-center rounded-3xl bg-white dark:bg-luxury-cardBg border border-slate-200/50 dark:border-white/5 text-slate-400 text-xs font-medium">
              No orders logged in database yet. Try simulating customer checkouts!
            </div>
          ) : (
            <div class="bg-white dark:bg-luxury-cardBg border border-slate-200/50 dark:border-white/5 rounded-3xl overflow-hidden shadow-xl overflow-x-auto">
              <table class="w-full text-xs text-left">
                <thead class="bg-slate-50 dark:bg-slate-900/50 text-[10px] font-extrabold uppercase tracking-widest text-slate-400 border-b border-slate-100 dark:border-white/5">
                  <tr>
                    <th class="px-6 py-4">Order Reference</th>
                    <th class="px-6 py-4">Purchase Date</th>
                    <th class="px-6 py-4">Destination City</th>
                    <th class="px-6 py-4">Purchased Lines</th>
                    <th class="px-6 py-4">Invoice Bill</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100 dark:divide-white/5">
                  {orders.map((order) => (
                    <tr key={order._id} class="hover:bg-slate-50/50 dark:hover:bg-slate-950/20 transition-colors">
                      <td class="px-6 py-4 font-extrabold uppercase tracking-wider text-brand-500 text-[11px]">
                        {order._id}
                      </td>
                      <td class="px-6 py-4 text-slate-400">
                        {new Date(order.createdAt).toLocaleString()}
                      </td>
                      <td class="px-6 py-4 text-slate-600 dark:text-slate-300 font-semibold">
                        {order.shippingAddress.city}, {order.shippingAddress.country}
                      </td>
                      <td class="px-6 py-4 text-slate-400">
                        {order.orderItems.map((item) => (
                          <div key={item.product} class="max-w-xs truncate text-[11px]">
                            {item.name} <strong class="text-slate-500 font-normal">x{item.qty}</strong>
                          </div>
                        ))}
                      </td>
                      <td class="px-6 py-4 font-extrabold text-sm text-slate-700 dark:text-slate-200">
                        ${Number(order.totalPrice).toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

        </div>
      )}

      {/* ==========================================
          MODALS INTERFACES
      ========================================== */}
      
      {/* 1. CREATE PRODUCT MODAL */}
      {isCreateModalOpen && (
        <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-fade-in">
          <div class="w-full max-w-lg bg-white dark:bg-luxury-cardBg border border-slate-200 dark:border-white/10 rounded-3xl p-6 md:p-8 shadow-2xl relative animate-slide-up max-h-[90vh] overflow-y-auto">
            
            <button
              onClick={() => setIsCreateModalOpen(false)}
              class="absolute top-4 right-4 p-2 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors text-slate-400 hover:text-slate-200"
            >
              <X class="h-4.5 w-4.5" />
            </button>

            <div class="border-b border-slate-100 dark:border-white/5 pb-4 mb-6">
              <h2 class="text-lg font-extrabold tracking-tight">Launch New Product</h2>
              <p class="text-[10px] text-slate-400 mt-1">Deploy new premium items to store catalog registers</p>
            </div>

            <form onSubmit={handleCreateProduct} class="space-y-4">
              <div>
                <label class="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">Product Title</label>
                <input
                  type="text"
                  placeholder="e.g. Aura SoundScape Pro"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  class="w-full px-3.5 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-white/5 focus:border-brand-500/30 focus:outline-none"
                />
              </div>

              <div class="grid grid-cols-2 gap-4">
                <div>
                  <label class="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">Pricing ($)</label>
                  <input
                    type="number"
                    step="0.01"
                    placeholder="299.99"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    class="w-full px-3.5 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-white/5 focus:border-brand-500/30 focus:outline-none"
                  />
                </div>
                <div>
                  <label class="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">Inventory Stock</label>
                  <input
                    type="number"
                    placeholder="10"
                    value={stock}
                    onChange={(e) => setStock(e.target.value)}
                    class="w-full px-3.5 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-white/5 focus:border-brand-500/30 focus:outline-none"
                  />
                </div>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label class="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    class="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-white/5 focus:outline-none"
                  >
                    <option value="Audio">Audio Acoustics</option>
                    <option value="Wearables">Wearables</option>
                    <option value="Accessories">Accessories</option>
                    <option value="Furniture">Furniture Ergonomics</option>
                  </select>
                </div>
                <div>
                  <label class="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">Image Link (Optional)</label>
                  <input
                    type="text"
                    placeholder="https://image-source.com/file.jpg"
                    value={image}
                    onChange={(e) => setImage(e.target.value)}
                    class="w-full px-3.5 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-white/5 focus:border-brand-500/30 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label class="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">Description Overview</label>
                <textarea
                  placeholder="Detailed description specs..."
                  rows="3.5"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  class="w-full px-3.5 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-white/5 focus:border-brand-500/30 focus:outline-none"
                ></textarea>
              </div>

              <button
                type="submit"
                class="w-full py-3 rounded-xl bg-brand-500 hover:bg-brand-600 font-bold text-xs text-white shadow-glow transition-all mt-4"
              >
                Create and Launch Product
              </button>
            </form>

          </div>
        </div>
      )}

      {/* 2. EDIT PRODUCT MODAL */}
      {isEditModalOpen && targetProduct && (
        <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-fade-in">
          <div class="w-full max-w-lg bg-white dark:bg-luxury-cardBg border border-slate-200 dark:border-white/10 rounded-3xl p-6 md:p-8 shadow-2xl relative animate-slide-up max-h-[90vh] overflow-y-auto">
            
            <button
              onClick={() => setIsEditModalOpen(false)}
              class="absolute top-4 right-4 p-2 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors text-slate-400 hover:text-slate-200"
            >
              <X class="h-4.5 w-4.5" />
            </button>

            <div class="border-b border-slate-100 dark:border-white/5 pb-4 mb-6">
              <h2 class="text-lg font-extrabold tracking-tight">Edit Product Catalog Details</h2>
              <p class="text-[10px] text-slate-400 mt-1">Modify properties and settings for target product</p>
            </div>

            <form onSubmit={handleUpdateProduct} class="space-y-4">
              <div>
                <label class="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">Product Title</label>
                <input
                  type="text"
                  placeholder="Aura item name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  class="w-full px-3.5 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-white/5 focus:border-brand-500/30 focus:outline-none"
                />
              </div>

              <div class="grid grid-cols-2 gap-4">
                <div>
                  <label class="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">Pricing ($)</label>
                  <input
                    type="number"
                    step="0.01"
                    placeholder="299.99"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    class="w-full px-3.5 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-white/5 focus:border-brand-500/30 focus:outline-none"
                  />
                </div>
                <div>
                  <label class="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">Inventory Stock</label>
                  <input
                    type="number"
                    placeholder="10"
                    value={stock}
                    onChange={(e) => setStock(e.target.value)}
                    class="w-full px-3.5 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-white/5 focus:border-brand-500/30 focus:outline-none"
                  />
                </div>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label class="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    class="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-white/5 focus:outline-none"
                  >
                    <option value="Audio">Audio Acoustics</option>
                    <option value="Wearables">Wearables</option>
                    <option value="Accessories">Accessories</option>
                    <option value="Furniture">Furniture Ergonomics</option>
                  </select>
                </div>
                <div>
                  <label class="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">Image Link</label>
                  <input
                    type="text"
                    placeholder="Image URL link"
                    value={image}
                    onChange={(e) => setImage(e.target.value)}
                    class="w-full px-3.5 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-white/5 focus:border-brand-500/30 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label class="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">Description Overview</label>
                <textarea
                  placeholder="Specs details..."
                  rows="3.5"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  class="w-full px-3.5 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-white/5 focus:border-brand-500/30 focus:outline-none"
                ></textarea>
              </div>

              <button
                type="submit"
                class="w-full py-3 rounded-xl bg-brand-500 hover:bg-brand-600 font-bold text-xs text-white shadow-glow transition-all mt-4"
              >
                Apply Details Changes
              </button>
            </form>

          </div>
        </div>
      )}

    </div>
  );
};

export default AdminDashboard;
