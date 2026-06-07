import React, { useState, useEffect, useRef } from 'react';
import { 
  ShoppingBag, User as UserIcon, Heart, Trash2, Settings, Globe, Search, 
  Bot, Send, X, Plus, Minus, Edit, Check, Sun, Moon, Bell, Sparkles, 
  ArrowRight, Lock, Mail, Phone, Shield, Filter, Clock, ArrowUpRight, 
  BarChart3, Users, CheckCircle, TrendingUp, Upload, Star, ChevronRight,
  LogOut, ShoppingCart, RefreshCw
} from 'lucide-react';
import Loader from './components/Loader';
import { Product, Review, User, Order, AppNotification, ChatMessage, Language } from './types';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [language, setLanguage] = useState<Language>('so');
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [products, setProducts] = useState<Product[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [cart, setCart] = useState<{ product: Product, quantity: number }[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  
  // Navigation & UI States
  const [activeTab, setActiveTab] = useState<'shop' | 'dashboard' | 'profile'>('shop');
  const [authMode, setAuthMode] = useState<'login' | 'register' | 'forgot' | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [chatbotOpen, setChatbotOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [chatInput, setChatInput] = useState('');
  const [isChatTyping, setIsChatTyping] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  
  // Form fields for Auth
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authName, setAuthName] = useState('');
  const [authPhone, setAuthPhone] = useState('');
  const [authMessage, setAuthMessage] = useState({ type: '', text: '' });
  
  // 3D product showcase custom coordinates
  const [rotationX, setRotationX] = useState(15);
  const [rotationY, setRotationY] = useState(45);
  const [rotationZ, setRotationZ] = useState(0);
  const [showcaseColor, setShowcaseColor] = useState<string>('#3b82f6');

  // Admin section state variables
  const [adminProducts, setAdminProducts] = useState<Product[]>([]);
  const [adminOrders, setAdminOrders] = useState<Order[]>([]);
  const [adminUsers, setAdminUsers] = useState<User[]>([]);
  const [analyticsData, setAnalyticsData] = useState<any>(null);
  
  // Product editor forms
  const [editingId, setEditingId] = useState<string | null>(null);
  const [prodForm, setProdForm] = useState<Partial<Product>>({
    name: '', nameSo: '', description: '', descriptionSo: '', price: 0,
    category: 'Apple', stock: 10, image: '', features: [], featuresSo: []
  });
  const [featureInput, setFeatureInput] = useState('');
  const [featureInputSo, setFeatureInputSo] = useState('');

  // Floating notifications banner
  const [toast, setToast] = useState<{ messageEn: string; messageSo: string; type: string } | null>(null);

  // Stats Counters state simulation
  const [stats, setStats] = useState({ clients: 1240, gadgets: 4500, deliveryIdx: 99 });

  const chatEndRef = useRef<HTMLDivElement>(null);

  // Load everything
  useEffect(() => {
    fetchProducts();
    fetchNotifications();
    
    // Recovery of state from LocalStorage
    const storedUser = localStorage.getItem('somtech_user');
    if (storedUser) {
      try {
        setCurrentUser(JSON.parse(storedUser));
      } catch (e) {}
    }

    const storedCart = localStorage.getItem('somtech_cart');
    if (storedCart) {
      try {
        setCart(JSON.parse(storedCart));
      } catch (e) {}
    }

    const storedWish = localStorage.getItem('somtech_wishlist');
    if (storedWish) {
      try {
        setWishlist(JSON.parse(storedWish));
      } catch (e) {}
    }

    // Set greeting system message
    setChatMessages([
      { id: '1', sender: 'bot', text: 'Macaamil, Kulan wanaagsan! Anigu waa SomTech AI Kaaliye. Sifow alaab kasta, noo sheeg haddii aad u baahan tahay Apple, Laptops ama adeeg gaarsiin dalka gudihiisa!', timestamp: new Date().toLocaleTimeString() }
    ]);

    // Animate stats counter slightly on load
    const timer = setTimeout(() => {
      setStats({ clients: 1480, gadgets: 5120, deliveryIdx: 100 });
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (currentUser) {
      fetchUserDashboardData();
    }
  }, [currentUser]);

  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatMessages, isChatTyping]);

  const showToast = (en: string, so: string, type = 'success') => {
    setToast({ messageEn: en, messageSo: so, type });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  const fetchProducts = async () => {
    try {
      const resp = await fetch('/api/products');
      const data = await resp.json();
      setProducts(data);
      setAdminProducts(data);
    } catch (e) {}
  };

  const fetchNotifications = async () => {
    try {
      const resp = await fetch('/api/notifications');
      const data = await resp.json();
      setNotifications(data);
    } catch (e) {}
  };

  const fetchUserDashboardData = async () => {
    try {
      const resp = await fetch('/api/analytics');
      const data = await resp.json();
      setAnalyticsData(data);
      setAdminOrders(data.recentOrders || []);
      
      const respUsers = await fetch('/api/users');
      const dataUsers = await respUsers.json();
      setAdminUsers(dataUsers);
    } catch (e) {}
  };

  // Language & Theme logic
  const toggleLanguage = () => {
    const nextLang = language === 'en' ? 'so' : 'en';
    setLanguage(nextLang);
    showToast(`Language changed to ${nextLang === 'en' ? 'English' : 'Somali'}`, `Luuqadda waxaa loo beddelay ${nextLang === 'en' ? 'Ingiriis' : 'Soomaali'}`);
  };

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  // Shopping Cart & Wishlist mechanics
  const handleAddToWishlist = (pId: string) => {
    let nextWish = [...wishlist];
    if (nextWish.includes(pId)) {
      nextWish = nextWish.filter(id => id !== pId);
      showToast("Removed from wishlist", "Waa laga saaray liiska aad jeceshahay", "info");
    } else {
      nextWish.push(pId);
      showToast("Added to Wishlist!", "Waa lagu daray liiska aad jeceshahay!", "success");
    }
    setWishlist(nextWish);
    localStorage.setItem('somtech_wishlist', JSON.stringify(nextWish));
  };

  const handleAddToCart = (product: Product, quantity = 1) => {
    const existing = cart.find(item => item.product.id === product.id);
    let updatedCart = [];
    if (existing) {
      updatedCart = cart.map(item => 
        item.product.id === product.id 
          ? { ...item, quantity: item.quantity + quantity }
          : item
      );
    } else {
      updatedCart = [...cart, { product, quantity }];
    }
    setCart(updatedCart);
    localStorage.setItem('somtech_cart', JSON.stringify(updatedCart));
    showToast("Added to Shopping Cart", "Waa lagu daray gaadhiga adeega", "success");
  };

  const updateCartQuantity = (productId: string, delta: number) => {
    const updated = cart.map(item => {
      if (item.product.id === productId) {
        const nextQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: nextQty };
      }
      return item;
    });
    setCart(updated);
    localStorage.setItem('somtech_cart', JSON.stringify(updated));
  };

  const handleRemoveFromCart = (productId: string) => {
    const filtered = cart.filter(item => item.product.id !== productId);
    setCart(filtered);
    localStorage.setItem('somtech_cart', JSON.stringify(filtered));
    showToast("Item removed", "Kala saarista waa la dhamaystiray", "info");
  };

  const handleCheckout = async (address: string, phone: string) => {
    if (cart.length === 0) return;
    const total = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
    const orderPayload = {
      userId: currentUser?.id || 'guest',
      customerName: currentUser?.name || 'Guest User',
      customerEmail: currentUser?.email || 'guest@example.com',
      items: cart.map(item => ({
        productId: item.product.id,
        name: item.product.name,
        price: item.product.price,
        quantity: item.quantity,
        image: item.product.image
      })),
      total,
      address,
      phone
    };

    try {
      const resp = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderPayload)
      });
      if (resp.ok) {
        setCart([]);
        localStorage.removeItem('somtech_cart');
        setCartOpen(false);
        showToast("Order Placed Successfully!", "Dalabkaaga waa la gudbiyay si guul ah!", "success");
        fetchNotifications();
        if (currentUser) {
          fetchUserDashboardData();
        }
      }
    } catch (e) {}
  };

  const handleStatusChange = async (orderId: string, status: string) => {
    try {
      const resp = await fetch(`/api/orders/${orderId}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });
      if (resp.ok) {
        showToast("Order status updated", "Heerka dalabka waa la bedelay");
        fetchUserDashboardData();
        fetchNotifications();
      }
    } catch (e) {}
  };

  // Authentication flows
  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthMessage({ type: '', text: '' });
    
    if (authMode === 'login') {
      try {
        const resp = await fetch('/api/users/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: authEmail, password: authPassword })
        });
        const data = await resp.json();
        if (resp.ok) {
          setCurrentUser(data);
          localStorage.setItem('somtech_user', JSON.stringify(data));
          setAuthMode(null);
          showToast(`Welcome back, ${data.name}!`, `Ku soo dhawaada, ${data.name}!`);
        } else {
          setAuthMessage({ type: 'error', text: data.error || 'Login Failed' });
        }
      } catch (error) {
        setAuthMessage({ type: 'error', text: 'Error interacting with server' });
      }
    } else if (authMode === 'register') {
      try {
        const resp = await fetch('/api/users/signup', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name: authName, email: authEmail, password: authPassword, phone: authPhone })
        });
        const data = await resp.json();
        if (resp.ok) {
          setCurrentUser(data);
          localStorage.setItem('somtech_user', JSON.stringify(data));
          setAuthMode(null);
          showToast("Registration Complete!", "Isku diwaangelinta waa lagu guuleystay!");
        } else {
          setAuthMessage({ type: 'error', text: data.error || 'Signup Failed' });
        }
      } catch (error) {
        setAuthMessage({ type: 'error', text: 'Server interaction failed' });
      }
    } else if (authMode === 'forgot') {
      try {
        const resp = await fetch('/api/users/reset-password', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: authEmail })
        });
        const data = await resp.json();
        if (resp.ok) {
          setAuthMessage({ type: 'success', text: language === 'en' ? data.message : 'Xiriirka furaha cusub waxaa loo soo diray iimaylkaaga.' });
        } else {
          setAuthMessage({ type: 'error', text: data.error });
        }
      } catch (e) {}
    }
  };

  const handleGoogleSignInMock = async () => {
    // Elegant simulation of authenticating via Google Client accounts
    try {
      const response = await fetch('/api/users/google-signin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: "abdimunasar33@gmail.com", // Dynamic custom trigger so it connects user accounts instantly
          name: "Abdi Munasar",
          avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80"
        })
      });
      const data = await response.json();
      if (response.ok) {
        setCurrentUser(data);
        localStorage.setItem('somtech_user', JSON.stringify(data));
        setAuthMode(null);
        showToast("Logged in via Google Secure Account!", "Waxaad ku soo gashay ciwaanka saxda ah ee Google!");
      }
    } catch (e) {}
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('somtech_user');
    setActiveTab('shop');
    showToast("Successfully Logged Out", "Si nabad ah ayaad uga baxday ciwaanka");
  };

  // AI Chatbot API Interaction
  const handleSendChatMessage = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!chatInput.trim()) return;

    const userText = chatInput;
    const userMsg: ChatMessage = { id: `chat-${Date.now()}`, sender: 'user', text: userText, timestamp: new Date().toLocaleTimeString() };
    
    setChatMessages(prev => [...prev, userMsg]);
    setChatInput('');
    setIsChatTyping(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userText,
          history: chatMessages.slice(-8) // Limit history logs context size
        })
      });
      const data = await response.json();
      setIsChatTyping(false);
      setChatMessages(prev => [...prev, {
        id: `chat-bot-${Date.now()}`,
        sender: 'bot',
        text: data.text,
        timestamp: new Date().toLocaleTimeString()
      }]);
    } catch (error) {
      setIsChatTyping(false);
    }
  };

  // Product Addition & modification (Admin)
  const handleAddOrEditProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    const method = editingId ? 'PUT' : 'POST';
    const endpoint = editingId ? `/api/products/${editingId}` : '/api/products';
    
    try {
      const resp = await fetch(endpoint, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...prodForm,
          price: Number(prodForm.price) || 0,
          stock: Number(prodForm.stock) || 0
        })
      });
      if (resp.ok) {
        showToast(editingId ? "Product updated successfully" : "New product published", editingId ? "Moodeelka waa la cusbooneysiiyay" : "Alaab cusub ayaa la soo bandhigay");
        setEditingId(null);
        setProdForm({ name: '', nameSo: '', description: '', descriptionSo: '', price: 0, category: 'Apple', stock: 10, image: '', features: [], featuresSo: [] });
        fetchProducts();
      }
    } catch (e) {}
  };

  const handleDeleteProduct = async (id: string) => {
    if (!confirm(language === 'en' ? 'Are you sure you want to delete this product?' : 'Ma hubtaa inaad rabto inaad tirtirto alaabtan?')) return;
    try {
      const resp = await fetch(`/api/products/${id}`, { method: 'DELETE' });
      if (resp.ok) {
        showToast("Product deleted", "Alaabtii waa la tirtiray", "info");
        fetchProducts();
      }
    } catch (e) {}
  };

  const handleImageUploadBase64 = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = async () => {
      const base64String = reader.result as string;
      try {
        const resp = await fetch('/api/upload', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ base64Data: base64String, filename: file.name })
        });
        const data = await resp.json();
        setProdForm(prev => ({ ...prev, image: data.url }));
        showToast("Image Uploaded Finished!", "Sawirka waa la galiyay oo loo qoondeeyay si sax ah!");
      } catch (err) {}
    };
    reader.readAsDataURL(file);
  };

  // Reviews Poster
  const handlePostReview = async (productId: string, rating: number, comment: string, name: string) => {
    try {
      const resp = await fetch(`/api/products/${productId}/reviews`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rating, comment, name })
      });
      if (resp.ok) {
        showToast("Review submitted successfully!", "Fikirkaaga waa la gudbiyay si guul ah!");
        // Refresh product item ratings live
        fetchProducts();
        if (selectedProduct?.id === productId) {
          const updatedResp = await fetch(`/api/products/${productId}`);
          // Re-fetch reviews
          const reviewsResp = await fetch(`/api/products/${productId}/reviews`);
          const reviewsData = await reviewsResp.json();
          setReviews(reviewsData);
        }
      }
    } catch (e) {}
  };

  // Dynamic products listing filter
  const filteredProducts = products.filter(p => {
    const matchesSearch = 
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      (p.nameSo && p.nameSo.toLowerCase().includes(searchQuery.toLowerCase())) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (selectedCategory === 'All') return matchesSearch;
    return matchesSearch && p.category === selectedCategory;
  });

  const cartTotalAmount = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);

  // Auto clear all notifications
  const handleClearNotifications = async () => {
    try {
      await fetch('/api/notifications/read-all', { method: 'POST' });
      fetchNotifications();
      showToast("Clear finished", "Xogta farriimaha waa la nadiifiyay", "info");
    } catch (e) {}
  };

  if (loading) {
    return <Loader language={language} onComplete={() => setLoading(false)} />;
  }

  // Pre-calculated features translation lists based on choice
  const t = {
    heroTitleEn: "Mogadishu Tech Universe",
    heroTitleSo: "Dukaanka Tiknoolajiyada SomTech",
    heroSubEn: "Step into an immersive tech galaxy with rotating 3D showcase, instant premium shipping & real-time bilingual AI shopping chatbot.",
    heroSubSo: "U gudub galaxy caalami ah oo casri ah oo leh qalabka 3D oo wareegaya, gaarsiin degdeg ah dalka oo dhan & AI chatbot caawiye ah.",
    placeholderSearchEn: "Search gadgets (iPhone, HP Spectre, Tecno...)",
    placeholderSearchSo: "Raadi qalabka (iPhone, Laptops, Infinix...)",
    statsClients: "Happy Customers",
    statsGadgets: "Gadgets Shipped",
    reviewsTitleEn: "Customer Testimonials",
    reviewsTitleSo: "Rayaatada Macaamiisheenna",
    botBtnEn: "AI Co-pilot",
    botBtnSo: "AI Caawiye",
    cartLabelEn: "Your Basket",
    cartLabelSo: "Kalluunkaaga",
    btnBuyEn: "Buy Now",
    btnBuySo: "Iibso Hadda",
    allGadgetsEn: "Our Catalog",
    allGadgetsSo: "Agabkayada Diyaarka Ah",
    profileEn: "Profile",
    profileSo: "Ciwaankaaga",
    merchantNavEn: "Merchant Terminal",
    merchantNavSo: "Maamulka Bakhaarka",
    customerDashboardEn: "Client Dashboard",
    customerDashboardSo: "Warbixinta Macaamiisha"
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${theme === 'dark' ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'}`}>
      
      {/* Background visual waves & particle glows */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className={`absolute top-1/4 left-1/4 w-[400px] h-[400px] rounded-full blur-[140px] opacity-20 bg-cyan-500`} />
        <div className={`absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full blur-[160px] opacity-15 bg-indigo-500`} />
        
        {/* Animated matrix wireframe overlay under dark mode */}
        {theme === 'dark' && (
          <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] bg-[size:24px_24px] opacity-25" />
        )}
      </div>

      {/* Floating System Toast */}
      {toast && (
        <div className={`fixed bottom-6 left-6 z-50 flex items-center p-4 rounded-xl shadow-2xl transition-all duration-300 border backdrop-blur-md translate-y-0 ${
          toast.type === 'success' 
            ? 'bg-emerald-950/85 text-emerald-300 border-emerald-500/50' 
            : 'bg-indigo-950/85 text-cyan-300 border-cyan-500/50'
        }`}>
          <Sparkles className="h-5 w-5 mr-3 shrink-0 text-amber-400 animate-pulse" />
          <p className="text-sm font-medium">
            {language === 'so' ? toast.messageSo : toast.messageEn}
          </p>
        </div>
      )}

      {/* FIXED HEADER BAR */}
      <header className={`sticky top-0 z-40 backdrop-blur-xl border-b transition-all ${
        theme === 'dark' ? 'bg-slate-950/80 border-slate-800' : 'bg-white/80 border-slate-200'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setActiveTab('shop')}>
            <div className="bg-gradient-to-tr from-cyan-500 to-indigo-600 p-2 rounded-xl text-white shadow-lg shadow-cyan-500/20">
              <ShoppingBag className="h-5 w-5" />
            </div>
            <div className="font-bold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-400">
              SomTech<span className="text-xs ml-0.5 font-semibold text-cyan-500 uppercase tracking-widest block sm:inline">Store</span>
            </div>
          </div>

          {/* Core Controls: Theme, Language, Profile, Admin, Cart */}
          <div className="flex items-center gap-3">
            
            {/* Language Switcher */}
            <button 
              id="lang-btn"
              onClick={toggleLanguage}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition border border-cyan-500/30 hover:border-cyan-500 bg-cyan-500/10 text-cyan-400"
            >
              <Globe className="h-4.5 w-4.5" />
              <span>{language === 'en' ? 'SOM' : 'ENG'}</span>
            </button>

            {/* Light/Dark Toggle */}
            <button 
              id="theme-btn"
              onClick={toggleTheme}
              className="p-2 rounded-lg border transition hover:bg-slate-800/40 border-slate-700 text-slate-300"
            >
              {theme === 'dark' ? <Sun className="h-4.5 w-4.5 text-amber-400" /> : <Moon className="h-4.5 w-4.5 text-indigo-500" />}
            </button>

            {/* Notification system */}
            <div className="relative">
              <button 
                id="notif-btn"
                onClick={() => setNotifOpen(!notifOpen)}
                className="p-2 rounded-lg border border-slate-700 text-slate-300 relative transition hover:bg-slate-800/40"
              >
                <Bell className="h-4.5 w-4.5" />
                {notifications.filter(n => !n.read).length > 0 && (
                  <span className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-rose-500 animate-pulse" />
                )}
              </button>

              {/* Notification dropbox */}
              {notifOpen && (
                <div className="absolute right-0 mt-3 w-80 rounded-2xl shadow-2xl border p-4 z-50 glassmorphism-dark text-slate-200">
                  <div className="flex justify-between items-center pb-2 mb-2 border-b border-slate-800">
                    <h4 className="font-semibold text-sm">Notifications</h4>
                    <button onClick={handleClearNotifications} className="text-xs text-cyan-400 hover:underline">
                      Mark read
                    </button>
                  </div>
                  <div className="max-h-60 overflow-y-auto space-y-2.5">
                    {notifications.length === 0 ? (
                      <p className="text-xs text-slate-400 text-center py-4">No new notifications</p>
                    ) : (
                      notifications.map(n => (
                        <div key={n.id} className="p-2 rounded bg-slate-900/50 text-xs border border-slate-800">
                          <p className="font-semibold text-cyan-400">{language === 'en' ? n.titleEn : n.titleSo}</p>
                          <p className="text-slate-300 mt-1">{language === 'en' ? n.messageEn : n.messageSo}</p>
                          <span className="text-[10px] text-slate-500 block mt-1">{new Date(n.date).toLocaleString()}</span>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Cart Button */}
            <button 
              id="cart-btn"
              onClick={() => setCartOpen(true)}
              className="p-2 rounded-lg bg-cyan-500 hover:bg-cyan-600 text-white flex items-center gap-1.5 font-bold text-xs relative"
            >
              <ShoppingCart className="h-4.5 w-4.5" />
              <span className="hidden sm:inline font-semibold">{language === 'en' ? 'Basket' : 'Gaadhiga'}</span>
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-[10px] text-white w-4.5 h-4.5 rounded-full flex items-center justify-center font-bold">
                  {cart.reduce((sum, item) => sum + item.quantity, 0)}
                </span>
              )}
            </button>

            {/* Profile Drop / Logged details */}
            {currentUser ? (
              <div className="flex items-center gap-2">
                {currentUser.role === 'admin' && (
                  <button 
                    id="admin-switch-btn"
                    onClick={() => setActiveTab(activeTab === 'dashboard' ? 'shop' : 'dashboard')}
                    className="hidden md:flex items-center gap-1 text-xs font-semibold px-3 py-1.5 bg-gradient-to-r from-cyan-500 to-indigo-500 rounded-lg text-white"
                  >
                    <Settings className="h-3.5 w-3.5 animate-spin-slow" />
                    <span>{activeTab === 'dashboard' ? 'Shop' : t.merchantNavEn}</span>
                  </button>
                )}
                
                <button 
                  id="profile-anchor-btn"
                  onClick={() => setActiveTab('profile')}
                  className="w-9 h-9 rounded-full border-2 border-cyan-400 overflow-hidden"
                >
                  <img src={currentUser.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=50"} alt="User profile" className="object-cover w-full h-full" />
                </button>
              </div>
            ) : (
              <button 
                id="login-dialog-btn"
                onClick={() => setAuthMode('login')}
                className="flex items-center gap-1 text-xs font-semibold bg-slate-800 text-slate-200 border border-slate-700 px-3.5 py-2 rounded-lg hover:bg-slate-700"
              >
                <UserIcon className="h-4 w-4" />
                <span>{language === 'en' ? 'Guest Login' : 'Gari gal'}</span>
              </button>
            )}

          </div>

        </div>
      </header>

      {/* CORE FRAME LAYOUT AREA */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* SHOP TABS SECTION */}
        {activeTab === 'shop' && (
          <div>
            
            {/* HERO MODULE WITH 3D PERSPECTIVE DEVICE SHOWCASE */}
            <div className="relative rounded-3xl overflow-hidden glassmorphism-dark border border-slate-800 p-8 sm:p-12 mb-12 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
              <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-cyan-600/10 to-indigo-600/10 rounded-full blur-3xl pointer-events-none" />
              
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
                
                {/* HERO COPY text */}
                <div className="lg:col-span-7 space-y-6">
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 rounded-full text-xs font-medium animate-pulse">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Free Shipping across Somalia (Muqdisho & Hargeysa)</span>
                  </div>
                  
                  <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-100 to-cyan-100">
                    {language === 'so' ? t.heroTitleSo : t.heroTitleEn}
                  </h2>
                  <p className="text-slate-300 text-base sm:text-lg max-w-xl font-light leading-relaxed">
                    {language === 'so' ? t.heroSubSo : t.heroSubEn}
                  </p>

                  <div className="flex flex-wrap gap-4 pt-2">
                    <a href="#catalog" className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-indigo-500 hover:from-cyan-600 hover:to-indigo-600 text-white font-bold rounded-xl shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/30 transition flex items-center gap-1.5 text-sm">
                      <span>{language === 'so' ? 'Hadda Macamee' : 'Explore Collections'}</span>
                      <ArrowRight className="h-4 w-4" />
                    </a>
                    
                    <button 
                      onClick={() => setChatbotOpen(true)}
                      className="px-5 py-3 rounded-xl border border-slate-700 bg-slate-900/60 hover:bg-slate-800 text-cyan-400 hover:text-cyan-300 font-bold text-sm transition flex items-center gap-1.5"
                    >
                      <Bot className="h-4.5 w-4.5 animate-bounce" />
                      <span>{language === 'en' ? 'Chat with AI Support' : 'La hadal AI Kaaliyaha'}</span>
                    </button>
                  </div>

                  {/* Stat Counters with subtle animation */}
                  <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-850">
                    <div className="space-y-1">
                      <p className="text-2xl font-black text-white hover:text-cyan-400 transition cursor-default">
                        {stats.clients}+
                      </p>
                      <p className="text-[10px] text-slate-400 uppercase tracking-widest">{t.statsClients}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-2xl font-black text-white hover:text-cyan-400 transition cursor-default">
                        {stats.gadgets}+
                      </p>
                      <p className="text-[10px] text-slate-400 uppercase tracking-widest">{t.statsGadgets}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-2xl font-black text-cyan-400">
                        {stats.deliveryIdx}%
                      </p>
                      <p className="text-[10px] text-slate-400 uppercase tracking-widest">Safe Delivery</p>
                    </div>
                  </div>

                </div>

                {/* INTERACTIVE 3D PERSPECTIVE DEVICE PRESENTATION CHAMBER */}
                <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
                  
                  {/* Subtle orbiting rings simulating solar path */}
                  <div className="absolute w-72 h-72 border border-slate-800/80 rounded-full animate-spin-slow pointer-events-none" />
                  <div className="absolute w-56 h-56 border border-cyan-500/10 rounded-full animate-spin-slow duration-8000 pointer-events-none" />

                  {/* Rotatable Device Shell Frame */}
                  <div 
                    className="relative w-48 h-80 bg-slate-900 rounded-[2.5rem] border-4 border-slate-800 shadow-[0_25px_60px_rgba(0,0,0,0.8)] flex flex-col overflow-hidden transition-all duration-300 transform preserve-3d"
                    style={{
                      transform: `perspective(1000px) rotateX(${rotationX}deg) rotateY(${rotationY}deg) rotateZ(${rotationZ}deg)`,
                      background: `radial-gradient(circle at 50% 20%, ${showcaseColor}20, #0f172a)`
                    }}
                  >
                    
                    {/* Speaker grill / Camera punchhole notch */}
                    <div className="absolute top-2.5 left-1/2 transform -translate-x-1/2 w-16 h-4 bg-slate-950 rounded-full z-20 flex items-center justify-around px-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-800" />
                      <span className="w-5 h-1 rounded bg-slate-800" />
                    </div>

                    {/* Glare effect */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/0 pointer-events-none z-10" />

                    {/* Active product screens display rendering inside 3D environment */}
                    <div className="p-4 pt-10 flex flex-col justify-between h-full relative z-10">
                      
                      <div>
                        <div className="flex justify-between items-center mb-4">
                          <span className="text-[10px] text-cyan-400 font-mono tracking-widest">SOMTECH 3D</span>
                          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                        </div>
                        <h4 className="text-sm font-bold text-white mb-1">Cabon 30 Premier</h4>
                        <p className="text-[10px] text-slate-400 line-clamp-3">Sony dual chipset, 50MP cameras. Extremely tailored for speed.</p>
                      </div>

                      <div className="space-y-2">
                        <div className="w-full bg-slate-800/80 p-2 rounded-lg border border-slate-700/50">
                          <p className="text-[9px] text-slate-400 text-center font-mono">3D Interactive Control Panel</p>
                          <div className="flex justify-between mt-1 text-[8px] text-cyan-300 font-bold">
                            <span>$449 Original</span>
                            <span>IN STOCK</span>
                          </div>
                        </div>
                        <button className="w-full py-1.5 bg-gradient-to-r from-cyan-500 to-indigo-500 text-white rounded-lg text-[10px] font-bold">
                          {language === 'en' ? 'Select Spec' : 'Sifee qalabka'}
                        </button>
                      </div>

                    </div>

                    {/* Bottom charging outlet simulation */}
                    <div className="absolute bottom-1 w-12 h-1 bg-slate-950 left-1/2 -translate-x-1/2 rounded-full" />
                  </div>

                  {/* Manual controls for 3D perspective display */}
                  <div className="mt-8 bg-slate-900/80 border border-slate-800 rounded-xl p-3 max-w-xs w-full space-y-2 text-xs">
                    <p className="font-semibold text-[11px] text-center text-cyan-400">TOUCH / SLIDE TO ROTATE DEVICE</p>
                    <div className="space-y-1">
                      <div className="flex justify-between text-[10px] text-slate-400">
                        <span>Rotation Y ({rotationY}°)</span>
                        <span>Axis Y</span>
                      </div>
                      <input 
                        type="range" min="-180" max="180" 
                        value={rotationY} 
                        onChange={(e) => setRotationY(Number(e.target.value))}
                        className="w-full accent-cyan-400 h-1 bg-slate-800 rounded-lg"
                      />
                    </div>
                    <div className="flex justify-between gap-1.5">
                      {['#3b82f6', '#ec4899', '#10b981', '#f59e0b'].map(col => (
                        <button 
                          key={col} 
                          onClick={() => setShowcaseColor(col)}
                          className="flex-1 h-3.5 rounded border border-slate-700" 
                          style={{ backgroundColor: col }} 
                        />
                      ))}
                    </div>
                  </div>

                </div>

              </div>
            </div>

            {/* PRODUCT CATALOG CONTROLS & BROWSER */}
            <div id="catalog" className="scroll-mt-20 mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              
              {/* Categories selectors */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none">
                {['All', 'Apple', 'Samsung', 'Tecno', 'Infinix', 'iPad', 'Laptops'].map(cat => (
                  <button
                    key={cat}
                    onClick={() => {
                        setSelectedCategory(cat);
                        showToast(`Viewing category: ${cat}`, `Hadda baadhaya qeybta: ${cat}`, "info");
                    }}
                    className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all duration-200 ${
                      selectedCategory === cat 
                        ? 'bg-cyan-500 text-white shadow-md shadow-cyan-500/20' 
                        : 'bg-slate-900 border border-slate-800 hover:bg-slate-850 hover:border-slate-700 text-slate-300'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Dynamic Instant Search bar */}
              <div className="relative w-full md:w-80">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  placeholder={language === 'en' ? t.placeholderSearchEn : t.placeholderSearchSo}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 text-sm rounded-xl border transition-all bg-slate-900 border-slate-800 focus:outline-none focus:border-cyan-400 text-slate-100 placeholder-slate-500"
                />
              </div>

            </div>

            {/* PRODUCT GRID LAYOUT */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map(product => {
                const isFavorite = wishlist.includes(product.id);
                return (
                  <div 
                    key={product.id}
                    id={`prod-card-${product.id}`}
                    className="group rounded-2xl overflow-hidden border transition-all duration-300 hover:-translate-y-1 bg-slate-900/60 border-slate-850 hover:border-slate-700/80 shadow-lg hover:shadow-cyan-950/20"
                  >
                    
                    {/* Image anchor wrapper */}
                    <div className="relative h-48 sm:h-52 overflow-hidden bg-slate-950">
                      
                      {/* Image tag slide carousel layout */}
                      <img 
                        src={product.image} 
                        alt={product.name} 
                        className="object-cover w-full h-full transition duration-500 group-hover:scale-105"
                      />

                      {/* Hot Sale Tags / Stock limits badge */}
                      <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                        <span className="px-2 py-0.5 rounded-md bg-gradient-to-r from-red-500 to-amber-500 text-[9px] uppercase tracking-wider font-extrabold text-white">
                          HOT SALE
                        </span>
                        {product.stock <= 15 && (
                          <span className="px-2 py-0.5 rounded-md bg-rose-600 text-[9px] font-extrabold text-white">
                            ONLY {product.stock} LEFT
                          </span>
                        )}
                      </div>

                      {/* Wishlist triggers anchor */}
                      <button 
                        onClick={() => handleAddToWishlist(product.id)}
                        className="absolute top-3 right-3 p-2 rounded-full border backdrop-blur-md transition border-slate-800 text-slate-300 hover:text-rose-500 bg-slate-900/60"
                      >
                        <Heart className={`h-4 w-4 ${isFavorite ? 'fill-rose-500 text-rose-500' : ''}`} />
                      </button>

                    </div>

                    {/* Meta specifications overview */}
                    <div className="p-5 space-y-3.5">
                      
                      <div>
                        <div className="flex justify-between items-center text-xs text-cyan-400 font-semibold mb-1">
                          <span>{product.category}</span>
                          <span className="flex items-center gap-0.5 text-amber-400">
                            <Star className="h-3 w-3 fill-amber-400" />
                            <span>{product.rating}</span>
                          </span>
                        </div>
                        
                        <h4 className="font-bold text-base text-white group-hover:text-cyan-300 transition-colors line-clamp-1">
                          {language === 'so' ? product.nameSo : product.name}
                        </h4>
                        
                        <p className="text-slate-400 text-xs line-clamp-2 mt-1">
                          {language === 'so' ? product.descriptionSo : product.description}
                        </p>
                      </div>

                      {/* Prices & Action drawers */}
                      <div className="flex justify-between items-center pt-3 border-t border-slate-850">
                        <div>
                          <p className="text-[10px] text-slate-400 uppercase tracking-wider font-mono">Price</p>
                          <p className="text-xl font-black text-white">${product.price}</p>
                        </div>

                        <div className="flex gap-1.5">
                          {/* Specs presentation triggers */}
                          <button 
                            onClick={() => {
                              setSelectedProduct(product);
                              fetch(`/api/products/${product.id}/reviews`)
                                .then(r => r.json())
                                .then(setReviews);
                            }}
                            className="p-2 rounded-xl text-slate-300 border border-slate-700 text-xs transition hover:bg-slate-850"
                          >
                            Details
                          </button>
                          
                          <button 
                            onClick={() => handleAddToCart(product)}
                            className="px-3.5 py-2 bg-cyan-500 hover:bg-cyan-600 text-white font-bold rounded-xl text-xs transition flex items-center gap-1 shadow-md shadow-cyan-500/10"
                          >
                            <ShoppingCart className="h-3 w-3" />
                            <span>{language === 'so' ? 'Dooro' : 'Buy'}</span>
                          </button>
                        </div>
                      </div>

                    </div>

                  </div>
                );
              })}
            </div>

            {/* CUSTOMER TESTIMONIALS CAROUSEL */}
            <div className="mt-20 p-8 rounded-3xl glassmorphism border border-slate-800">
              <h3 className="text-xl font-bold tracking-tight text-white mb-6 text-center">
                {language === 'so' ? t.reviewsTitleSo : t.reviewsTitleEn}
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { name: "Maxamed Cali", textSo: "MacBook-ga aan ka iibsaday dukaanka ruxuxda waa mid dhab ah oo tayadiisu fiicantahay. Isgaarsiinta waa mid isku xidhan oo goor kasta diyaar ah.", textEn: "The MacBook I bought is absolutely supreme. Delivery was fast and the product is completely genuine.", title: "HP Spectre Customer" },
                  { name: "Asma Nuur", textSo: "Camon 30 Premier-ka ayaa aad u qurux badan dhab ahaantii. AI Chatbot-ka ayaa iga caawiyay inaan dalabka si degdeg ah u gooyo.", textEn: "The AI assistant guided me perfectly to select the camera specs I required. Fantastic experience!", title: "Tecno Enthusiast" },
                  { name: "Eng Cabdullaahi", textSo: "Adeegga dukaanka SomTech waa kii ugu horreeyey ee Muqdisho ka hirgeliya dynamic 3D showcase. Waa mid dhiirigelin mudan dhab ahaan.", textEn: "Amazing customer support and interactive web. Highly recommend SomTech to everyone in East Africa.", title: "Tech Veteran" }
                ].map((item, idx) => (
                  <div key={idx} className="p-5 rounded-2xl bg-slate-950/40 border border-slate-800 space-y-3">
                    <div className="flex items-center gap-1 text-amber-400">
                      {[...Array(5)].map((_, i) => <Star key={i} className="h-3 w-3 fill-amber-400" />)}
                    </div>
                    <p className="text-slate-300 text-xs italic">
                      "{language === 'so' ? item.textSo : item.textEn}"
                    </p>
                    <div>
                      <p className="text-xs font-bold text-white">{item.name}</p>
                      <p className="text-[10px] text-cyan-400">{item.title}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* CUSTOMER OR MERCHANT ADMIN PANEL */}
        {activeTab === 'dashboard' && currentUser?.role === 'admin' && (
          <div className="space-y-8 animate-fade-in">
            
            {/* Merchant Control Overview Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              
              <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-xs text-slate-400 font-mono">TOTAL REVENUE (USD)</span>
                  <TrendingUp className="h-5 w-5 text-emerald-400" />
                </div>
                <p className="text-2xl font-black text-white">$14,560</p>
                <span className="text-[10px] text-emerald-400 font-medium">+15.4% from last month</span>
              </div>

              <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-xs text-slate-400 font-mono">ACTIVE DEALS COUNTER</span>
                  <CheckCircle className="h-5 w-5 text-cyan-400" />
                </div>
                <p className="text-2xl font-black text-white">{analyticsData?.totalProducts || products.length}</p>
                <button onClick={() => {
                  setEditingId(null);
                  setProdForm({ name: '', nameSo: '', description: '', descriptionSo: '', price: 0, category: 'Apple', stock: 10, image: '', features: [], featuresSo: [] });
                }} className="text-[10px] text-cyan-400 hover:underline block mt-1">Publisher Wizard →</button>
              </div>

              <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-xs text-slate-400 font-mono">PENDING ORDERS</span>
                  <Clock className="h-5 w-5 text-amber-400 animate-pulse" />
                </div>
                <p className="text-2xl font-black text-white">
                  {analyticsData?.pendingOrders || adminOrders.filter(o => o.status === 'pending').length}
                </p>
                <span className="text-[10px] text-amber-400 font-medium">Require dispatch processing</span>
              </div>

              <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-xs text-slate-400 font-mono">REGISTERED GUESTS</span>
                  <Users className="h-5 w-5 text-indigo-400" />
                </div>
                <p className="text-2xl font-black text-white">{analyticsData?.totalCustomers || adminUsers.length}</p>
                <span className="text-[10px] text-indigo-400 font-medium">Synced with secure database</span>
              </div>

            </div>

            {/* VISUAL ANALYTICS AND METRIC CHARTS SECTION (SVG DRIVEN) */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              
              {/* Chart A: Monthly revenue lines */}
              <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
                <div className="flex justify-between items-center">
                  <h4 className="font-bold text-sm text-white">Monthly Store Revenue Breakdown</h4>
                  <span className="text-xs text-cyan-400 font-mono">USD ($)</span>
                </div>
                
                {/* Visual SVG line bar graph */}
                <div className="h-60 w-full flex items-end justify-between gap-2 pt-4 relative">
                  
                  {/* Grid background rails */}
                  <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-10">
                    {[1, 2, 3, 4, 5].map(i => <div key={i} className="w-full border-b border-white" />)}
                  </div>

                  {[
                    { label: "Jan", val: 30 },
                    { label: "Feb", val: 55 },
                    { label: "Mar", val: 40 },
                    { label: "Apr", val: 78 },
                    { label: "May", val: 95 },
                    { label: "Jun", val: 120 }
                  ].map((col, idx) => (
                    <div key={idx} className="flex-1 flex flex-col items-center gap-2 group relative z-10">
                      
                      {/* Tooltip bar indicator hover states */}
                      <span className="absolute -top-7 text-[10px] bg-cyan-500 text-white font-mono rounded px-1.5 py-0.5 opacity-0 group-hover:opacity-100 transition duration-150">
                        ${col.val * 120}
                      </span>

                      <div 
                        className="w-full rounded-t-lg bg-gradient-to-t from-indigo-600 via-sky-500 to-cyan-400 transition-all duration-500 group-hover:brightness-125"
                        style={{ height: `${(col.val / 120) * 160}px` }}
                      />
                      <span className="text-[10px] text-slate-400 uppercase font-mono font-bold">{col.label}</span>
                    </div>
                  ))}

                </div>
              </div>

              {/* Chart B: Category Market Share rings representation */}
              <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
                <h4 className="font-bold text-sm text-white">Sales Categories Density Share</h4>
                
                <div className="flex flex-col sm:flex-row items-center justify-around gap-4 h-60">
                  
                  {/* High visual appeal concentric analytics circle */}
                  <div className="relative w-36 h-36 flex items-center justify-center">
                    
                    {/* Ring background track */}
                    <div className="absolute inset-0 rounded-full border-12 border-slate-800" />
                    
                    {/* Glowing active colors indicators layered */}
                    <div className="absolute inset-2 rounded-full border-12 border-cyan-500/30" />
                    <div className="absolute inset-4 rounded-full border-12 border-indigo-500/20" />
                    
                    <div className="text-center">
                      <p className="text-xs text-slate-400 font-mono">TOP MATCH</p>
                      <p className="text-xl font-black text-cyan-400">Apple</p>
                    </div>

                  </div>

                  {/* Categories keys details list */}
                  <div className="grid grid-cols-2 gap-3 text-xs w-full sm:w-1/2">
                    {[
                      { cat: "Apple Devices", count: "48% Share", colorClass: "bg-cyan-400" },
                      { cat: "Samsung Mobiles", count: "25% Share", colorClass: "bg-emerald-400" },
                      { cat: "Laptops (HP/Mac)", count: "18% Share", colorClass: "bg-amber-400" },
                      { cat: "Others (Tecno/Infinix)", count: "9% Share", colorClass: "bg-rose-400" },
                    ].map((item, id) => (
                      <div key={id} className="space-y-0.5">
                        <div className="flex items-center gap-1.5">
                          <span className={`w-2.5 h-2.5 rounded-full ${item.colorClass}`} />
                          <p className="font-semibold text-slate-300">{item.cat}</p>
                        </div>
                        <p className="text-[10px] text-slate-500 pl-4">{item.count}</p>
                      </div>
                    ))}
                  </div>

                </div>

              </div>

            </div>

            {/* EDIT / ADD NEW PRODUCT FORM COMPONENT */}
            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-6">
              
              <div className="flex justify-between items-center pb-3 border-b border-slate-800">
                <h4 className="font-bold text-base text-white">
                  {editingId ? "Update Product Specifications" : "Publish New Tech Gadget to Store catalog"}
                </h4>
                {editingId && (
                  <button 
                    onClick={() => {
                      setEditingId(null);
                      setProdForm({ name: '', nameSo: '', description: '', descriptionSo: '', price: 0, category: 'Apple', stock: 10, image: '', features: [], featuresSo: [] });
                    }} 
                    className="p-1 px-3 text-xs border border-rose-500 text-rose-400 rounded-lg"
                  >
                    Cancel Edit
                  </button>
                )}
              </div>

              <form onSubmit={handleAddOrEditProduct} className="grid grid-cols-1 md:grid-cols-2 gap-6 text-slate-200">
                
                {/* Name English & Somali */}
                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-slate-400 font-bold">Product Name (English)</label>
                  <input
                    type="text" required
                    value={prodForm.name}
                    onChange={(e) => setProdForm({ ...prodForm, name: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-sm focus:border-cyan-400 focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-slate-400 font-bold">Product Name (Somali)</label>
                  <input
                    type="text" required
                    value={prodForm.nameSo}
                    onChange={(e) => setProdForm({ ...prodForm, nameSo: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-sm focus:border-cyan-400 focus:outline-none"
                  />
                </div>

                {/* Categories & prices */}
                <div className="grid grid-cols-3 gap-3 md:col-span-2">
                  
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-slate-400 font-bold">Category</label>
                    <select
                      value={prodForm.category}
                      onChange={(e: any) => setProdForm({ ...prodForm, category: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm focus:border-cyan-400 text-slate-300"
                    >
                      {['Samsung', 'Apple', 'Tecno', 'Infinix', 'iPad', 'Laptops'].map(c => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-slate-400 font-bold">Price (USD)</label>
                    <input
                      type="number" required
                      value={prodForm.price || ''}
                      onChange={(e) => setProdForm({ ...prodForm, price: Number(e.target.value) })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm focus:border-cyan-400 focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-slate-400 font-bold">Stock Capacity</label>
                    <input
                      type="number" required
                      value={prodForm.stock || ''}
                      onChange={(e) => setProdForm({ ...prodForm, stock: Number(e.target.value) })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm focus:border-cyan-400 focus:outline-none"
                    />
                  </div>

                </div>

                {/* Description English & Somali */}
                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-slate-400 font-bold">Description (English)</label>
                  <textarea
                    rows={3} required
                    value={prodForm.description}
                    onChange={(e) => setProdForm({ ...prodForm, description: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm focus:border-cyan-400 focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-slate-400 font-bold">Description (Somali)</label>
                  <textarea
                    rows={3} required
                    value={prodForm.descriptionSo}
                    onChange={(e) => setProdForm({ ...prodForm, descriptionSo: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm focus:border-cyan-400 focus:outline-none"
                  />
                </div>

                {/* Image Upload mechanics */}
                <div className="space-y-1.5 md:col-span-2">
                  <label className="text-xs font-mono text-slate-400 font-bold">Product Image (Upload File or Enter URL link)</label>
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
                    
                    <div className="md:col-span-8">
                      <input
                        type="text"
                        placeholder="Paste image link URL (e.g. Unsplash URL)"
                        value={prodForm.image}
                        onChange={(e) => setProdForm({ ...prodForm, image: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-805 rounded-xl px-4 py-2 text-xs focus:border-cyan-400 focus:outline-none text-slate-300"
                      />
                    </div>

                    <div className="md:col-span-4 relative">
                      <input 
                        type="file" 
                        accept="image/*" 
                        onChange={handleImageUploadBase64} 
                        className="absolute inset-0 opacity-0 w-full h-full cursor-pointer"
                      />
                      <div className="w-full py-2 border border-slate-750 border-dashed rounded-xl bg-slate-950 text-center text-xs font-semibold hover:border-cyan-500 transition text-cyan-400">
                        <Upload className="h-4 w-4 inline-block mr-1" />
                        Upload Device Image
                      </div>
                    </div>

                  </div>
                </div>

                <div className="md:col-span-2 pt-3">
                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl font-bold bg-gradient-to-r from-cyan-400 via-sky-500 to-indigo-600 text-white text-sm"
                  >
                    {editingId ? "Save Modified product details" : "Publish active product Listing"}
                  </button>
                </div>

              </form>

            </div>

            {/* ORDERS MANAGER LIST */}
            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
              <h4 className="font-bold text-base text-white">Active Customer Orders Tracker</h4>
              
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-300">
                  <thead className="bg-slate-950 text-slate-400 border-b border-slate-800">
                    <tr>
                      <th className="p-4">ORDER ID</th>
                      <th className="p-4">CLIENT NAME</th>
                      <th className="p-4">DESTINATION ADDRESS</th>
                      <th className="p-4">TOTAL</th>
                      <th className="p-4">STATUS</th>
                      <th className="p-4 text-center">ACTION SYSTEM STATUS</th>
                    </tr>
                  </thead>
                  <tbody>
                    {adminOrders.length === 0 ? (
                      <tr><td colSpan={6} className="p-4 text-center text-slate-500">No client orders registered on file</td></tr>
                    ) : (
                      adminOrders.map(order => (
                        <tr key={order.id} className="border-b border-slate-850 bg-slate-900/40 hover:bg-slate-850/30">
                          <td className="p-4 font-mono font-bold text-cyan-400">{order.id}</td>
                          <td className="p-4 font-semibold">{order.customerName}</td>
                          <td className="p-4 text-slate-400">{order.address}</td>
                          <td className="p-4 font-bold text-white">${order.total}</td>
                          <td className="p-4">
                            <span className={`px-2 py-1 rounded text-[10px] uppercase font-bold ${
                              order.status === 'delivered' ? 'bg-emerald-950/70 text-emerald-300' :
                              order.status === 'pending' ? 'bg-amber-950/75 text-amber-300' : 'bg-blue-950/75 text-blue-300'
                            }`}>
                              {order.status}
                            </span>
                          </td>
                          <td className="p-4 text-center">
                            <select
                              value={order.status}
                              onChange={(e) => handleStatusChange(order.id, e.target.value)}
                              className="bg-slate-950 border border-slate-800 rounded px-2.5 py-1 text-slate-200"
                            >
                              <option value="pending">Pending</option>
                              <option value="processing">Processing</option>
                              <option value="shipped">Shipped</option>
                              <option value="delivered">Delivered</option>
                              <option value="cancelled">Cancelled</option>
                            </select>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* MANAGE PRODUCTS CATALOG DECLARATIONS */}
            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
              <h4 className="font-bold text-base text-white">Direct Catalog Database Administration</h4>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {adminProducts.map(p => (
                  <div key={p.id} className="p-4 rounded-xl bg-slate-950 border border-slate-850 flex justify-between items-center">
                    <div className="space-y-1">
                      <p className="font-bold text-sm text-white line-clamp-1">{p.name}</p>
                      <p className="text-xs text-slate-400">${p.price} | Stock: {p.stock} units</p>
                    </div>

                    <div className="flex gap-1.5">
                      <button 
                        onClick={() => {
                          setEditingId(p.id);
                          setProdForm(p);
                          showToast("Editing details", "Hadda bedelaya macluumaadka", "info");
                        }}
                        className="p-1.5 bg-slate-800 text-cyan-400 rounded hover:bg-slate-700"
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                      
                      <button 
                        onClick={() => handleDeleteProduct(p.id)}
                        className="p-1.5 bg-slate-800 text-rose-400 rounded hover:bg-slate-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* SECURE USER PROFILE & GUESTS DASHBOARD */}
        {activeTab === 'profile' && (
          <div className="max-w-2xl mx-auto rounded-3xl glassmorphism border border-slate-800 overflow-hidden">
            
            <div className="h-36 bg-gradient-to-r from-cyan-500 via-sky-400 to-indigo-600 relative flex items-end px-8 pb-3">
              <Sparkles className="absolute top-4 right-4 h-6 w-6 text-white/50 animate-pulse" />
            </div>

            <div className="px-8 pb-8 relative">
              
              {/* Avatar position */}
              <div className="absolute -top-12 left-8 w-24 h-24 rounded-full border-4 border-slate-950 overflow-hidden bg-slate-900">
                <img src={currentUser?.avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100"} alt="User avatar" className="object-cover w-full h-full" />
              </div>

              <div className="pt-16 space-y-6">
                
                <div>
                  <h3 className="text-2xl font-black text-white">{currentUser?.name || "Anonymous Guest Customer"}</h3>
                  <p className="text-xs text-cyan-400 font-mono flex items-center gap-1 mt-1">
                    <Shield className="h-3 w-3" />
                    <span>SYSTEM ACCREDITED: {currentUser?.role?.toUpperCase() || "CUSTOMER"}</span>
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-slate-305">
                  <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
                    <p className="text-[10px] text-slate-400 uppercase tracking-wider font-mono">Email Credentials</p>
                    <p className="font-bold text-white">{currentUser?.email || "guest-customer@example.com"}</p>
                  </div>
                  
                  <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
                    <p className="text-[10px] text-slate-400 uppercase tracking-wider font-mono">Verified Phone</p>
                    <p className="font-bold text-white">{currentUser?.phone || "+252 (612) 000-000"}</p>
                  </div>
                </div>

                {/* Orders historical tracking for customers */}
                <div className="space-y-3.5">
                  <h4 className="font-bold text-sm text-white">Your Orders History</h4>
                  
                  <div className="space-y-2.5">
                    {adminOrders.filter(o => o.userId === currentUser?.id).length === 0 ? (
                      <p className="text-xs text-slate-500 py-4 italic text-center">No purchases recorded yet</p>
                    ) : (
                      adminOrders.filter(o => o.userId === currentUser?.id).map((order) => (
                        <div key={order.id} className="p-3 rounded-xl bg-slate-905 border border-slate-850 flex justify-between items-center text-xs">
                          <div className="space-y-0.5">
                            <p className="font-mono text-cyan-400 font-bold">{order.id}</p>
                            <span className="text-[10px] text-slate-400">{order.date}</span>
                          </div>
                          <span className={`px-2 py-0.5 rounded text-[9px] uppercase font-bold bg-slate-800 text-cyan-300`}>
                            {order.status}
                          </span>
                          <p className="font-bold text-white">${order.total}</p>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-850 flex justify-between">
                  <button 
                    onClick={handleLogout}
                    className="flex items-center gap-1 px-4 py-2 bg-slate-900 border border-slate-750 hover:bg-slate-800 rounded-xl text-xs text-rose-400 font-bold transition"
                  >
                    <LogOut className="h-4 w-4" />
                    <span>Checkout Server Logout</span>
                  </button>
                  
                  <button 
                    onClick={() => setActiveTab('shop')} 
                    className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-indigo-500 hover:from-cyan-600 hover:to-indigo-600 rounded-xl text-xs text-white font-bold"
                  >
                    Return to Galleria
                  </button>
                </div>

              </div>
            </div>

          </div>
        )}

      </main>

      {/* DETAILED SPECIFICATIONS MODAL */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm">
          <div className="relative max-w-2xl w-full bg-slate-900 border border-slate-800 text-slate-100 rounded-3xl overflow-hidden shadow-2xl">
            
            <button 
              onClick={() => setSelectedProduct(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-slate-800/80 hover:bg-slate-700 hover:text-white transition text-slate-400 z-10"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Specs Header with Image Slider preview */}
            <div className="grid grid-cols-1 sm:grid-cols-5 gap-6 p-6">
              
              <div className="sm:col-span-2 h-44 rounded-2xl overflow-hidden bg-slate-950">
                <img src={selectedProduct.image} alt={selectedProduct.name} className="object-cover w-full h-full" />
              </div>

              <div className="sm:col-span-3 space-y-2">
                <span className="text-[10px] text-cyan-400 font-mono uppercase font-bold mb-1 tracking-widest">{selectedProduct.category} specs sheet</span>
                <h3 className="text-xl font-bold text-white">{language === 'so' ? selectedProduct.nameSo : selectedProduct.name}</h3>
                <p className="text-xs text-slate-350">{language === 'so' ? selectedProduct.descriptionSo : selectedProduct.description}</p>
                <p className="text-2xl font-black text-white pt-2">${selectedProduct.price}</p>
              </div>

            </div>

            {/* Specifications Details Core */}
            <div className="px-6 pb-6 space-y-4">
              
              <div>
                <h4 className="text-xs uppercase font-mono font-bold tracking-widest text-cyan-400 mb-2">Technical Properties</h4>
                <div className="grid grid-cols-2 gap-2 text-xs bg-slate-950/60 p-3 rounded-2xl border border-slate-850">
                  {Object.entries((language === 'so' ? selectedProduct.specsSo : selectedProduct.specs) || selectedProduct.specs).map(([key, val]) => (
                    <div key={key} className="space-y-0.5">
                      <p className="text-[10px] text-slate-500 capitalize">{key}</p>
                      <p className="font-bold text-slate-200">{val}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs uppercase font-mono font-bold tracking-widest text-cyan-400 mb-2">Aesthetic Features</h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {((language === 'so' ? selectedProduct.featuresSo : selectedProduct.features) || selectedProduct.features).map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-1.5 text-slate-300">
                      <Check className="h-4 w-4 shrink-0 text-cyan-400 pt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* REVIEWS DISCLOSURE BLOCK WITH DIRECT FORMS */}
              <div className="space-y-3 pt-3 border-t border-slate-850">
                <div className="flex justify-between items-center text-xs">
                  <h4 className="font-bold uppercase font-mono text-cyan-400">Visitor Feedback Area</h4>
                  <span className="text-slate-500 font-mono">{reviews.length} reviews published</span>
                </div>

                <div className="max-h-36 overflow-y-auto space-y-2.5">
                  {reviews.length === 0 ? (
                    <p className="text-xs text-slate-500 italic py-2 text-center">Be the first to submit client feedback</p>
                  ) : (
                    reviews.map(rev => (
                      <div key={rev.id} className="p-2.5 rounded bg-slate-950/50 border border-slate-850/80 text-xs text-slate-200">
                        <div className="flex justify-between items-center mb-1">
                          <p className="font-bold text-white">{rev.name}</p>
                          <span className="text-[10px] text-slate-500">{rev.date}</span>
                        </div>
                        <p className="text-slate-350">{rev.comment}</p>
                      </div>
                    ))
                  )}
                </div>

                {/* Direct submission form */}
                <div className="bg-slate-950/40 p-3 rounded-2xl border border-slate-850 space-y-2">
                  <p className="text-[11px] text-cyan-400 font-bold uppercase">Leave a Review</p>
                  
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <input id="rev-name" type="text" placeholder="Your Name" className="bg-slate-900 border border-slate-800 rounded-lg p-1.5 focus:outline-none focus:border-cyan-400" />
                    <select id="rev-rating" className="bg-slate-900 border border-slate-800 rounded-lg p-1.5 focus:outline-none focus:border-cyan-400 text-slate-300">
                      <option value="5">⭐⭐⭐⭐⭐ (5 Star)</option>
                      <option value="4">⭐⭐⭐⭐ (4 Star)</option>
                      <option value="3">⭐⭐⭐ (3 Star)</option>
                    </select>
                  </div>
                  
                  <div className="flex gap-2">
                    <input id="rev-comment" type="text" placeholder="Write feedback comment..." className="flex-1 bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs focus:outline-none focus:border-cyan-400" />
                    <button 
                      onClick={() => {
                        const nameEl = document.getElementById('rev-name') as HTMLInputElement;
                        const ratingEl = document.getElementById('rev-rating') as HTMLSelectElement;
                        const commentEl = document.getElementById('rev-comment') as HTMLInputElement;
                        if (commentEl.value.trim() && nameEl.value.trim()) {
                          handlePostReview(selectedProduct.id, Number(ratingEl.value), commentEl.value, nameEl.value);
                          commentEl.value = ''; nameEl.value = '';
                        } else {
                          showToast("Please fill all form fields", "Fadlan buuxi meelaha bannaan", "warning");
                        }
                      }}
                      className="px-3.5 py-1.5 bg-cyan-500 text-white rounded-lg text-xs font-bold"
                    >
                      Post review
                    </button>
                  </div>
                </div>

              </div>

            </div>

            <div className="p-4 bg-slate-950 border-t border-slate-850 text-right">
              <button 
                onClick={() => {
                  handleAddToCart(selectedProduct);
                  setSelectedProduct(null);
                }}
                className="px-5 py-2.5 bg-cyan-500 hover:bg-cyan-600 text-white font-bold rounded-xl text-xs"
              >
                {language === 'so' ? 'Hox ku dar Gaadhiga' : 'Select & Add to basket'}
              </button>
            </div>

          </div>
        </div>
      )}

      {/* LOGIN & REGISTER DIALOG BOX OVERLAY */}
      {authMode && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 text-slate-100 rounded-3xl p-6 max-w-sm w-full relative space-y-6">
            
            <button 
              onClick={() => setAuthMode(null)}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-slate-850 text-slate-400 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="text-center space-y-1">
              <h3 className="text-xl font-bold tracking-tight text-white">
                {authMode === 'login' ? 'Accredited Customer Login' : 
                 authMode === 'register' ? 'Register Account' : 'Password Recovery Link'}
              </h3>
              <p className="text-xs text-slate-400">Secure entry access gateway portal</p>
            </div>

            {authMessage.text && (
              <div className={`p-3 text-xs rounded-xl ${
                authMessage.type === 'error' ? 'bg-red-950/60 text-red-300' : 'bg-emerald-950/60 text-emerald-300'
              }`}>
                {authMessage.text}
              </div>
            )}

            <form onSubmit={handleAuthSubmit} className="space-y-4">
              
              {authMode === 'register' && (
                <div className="space-y-1">
                  <label className="text-[10px] text-slate-400 font-mono uppercase font-bold">Full Name</label>
                  <input
                    type="text" required
                    placeholder="Enter full name"
                    value={authName}
                    onChange={(e) => setAuthName(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-cyan-400"
                  />
                </div>
              )}

              <div className="space-y-1">
                <label className="text-[10px] text-slate-400 font-mono uppercase font-bold">Email Address</label>
                <input
                  type="email" required
                  placeholder="name@example.com"
                  value={authEmail}
                  onChange={(e) => setAuthEmail(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-cyan-400"
                />
              </div>

              {authMode !== 'forgot' && (
                <div className="space-y-1">
                  <label className="text-[10px] text-slate-400 font-mono uppercase font-bold">Security Password</label>
                  <input
                    type="password" required
                    placeholder="••••••••"
                    value={authPassword}
                    onChange={(e) => setAuthPassword(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-cyan-400"
                  />
                </div>
              )}

              {authMode === 'register' && (
                <div className="space-y-1">
                  <label className="text-[10px] text-slate-400 font-mono uppercase font-bold">Phone Number</label>
                  <input
                    type="text"
                    placeholder="+252..."
                    value={authPhone}
                    onChange={(e) => setAuthPhone(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-cyan-400"
                  />
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-cyan-500 to-indigo-600 text-white rounded-xl font-bold text-xs"
              >
                {authMode === 'login' ? 'PROCEED TO ACCOUNT' : 
                 authMode === 'register' ? 'COMPLETE REGISTER' : 'EMAIL RESET CODE'}
              </button>

            </form>

            {/* Google Mock authentication link */}
            {authMode === 'login' && (
              <div className="space-y-3.5 pt-4 border-t border-slate-850">
                <button 
                  onClick={handleGoogleSignInMock}
                  className="w-full py-2.5 border border-slate-850 bg-slate-950 hover:bg-slate-850 rounded-xl flex items-center justify-center gap-2 text-xs font-bold transition text-slate-200"
                >
                  <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24">
                    <path fill="#EA4335" d="M12 5.04c1.72 0 3.25.59 4.46 1.76l3.35-3.35C17.77 1.54 15.09 0 12 0 7.35 0 3.32 2.67 1.34 6.57l3.92 3.03C6.18 6.94 8.87 5.04 12 5.04z" />
                    <path fill="#4285F4" d="M23.49 12.27c0-.81-.07-1.59-.2-2.35H12v4.51h6.46c-.29 1.48-1.11 2.72-2.34 3.55l3.64 2.83c2.13-1.97 3.73-4.87 3.73-8.54z" />
                    <path fill="#FBBC05" d="M5.26 14.18c-.24-.71-.38-1.47-.38-2.26s.14-1.55.38-2.26L1.34 6.57C.49 8.27 0 10.14 0 12s.49 3.73 1.34 5.43l3.92-3.25z" />
                    <path fill="#34A853" d="M12 24c3.24 0 5.95-1.07 7.94-2.91l-3.64-2.83c-1.01.68-2.3 1.09-4.3 1.09-3.13 0-5.82-1.9-6.74-4.56L1.34 17.57C3.32 21.41 7.35 24 12 24z" />
                  </svg>
                  <span>MUNICIPAL SIGN IN WITH GOOGLE</span>
                </button>
              </div>
            )}

            <div className="flex justify-between text-xs text-cyan-400">
              {authMode === 'login' ? (
                <>
                  <button onClick={() => setAuthMode('forgot')} className="hover:underline">Forgot password?</button>
                  <button onClick={() => setAuthMode('register')} className="hover:underline">Create new account</button>
                </>
              ) : (
                <button onClick={() => setAuthMode('login')} className="hover:underline w-full text-center">Already registered? Log in here</button>
              )}
            </div>

          </div>
        </div>
      )}

      {/* SHOPPING BASKET DRAWER (RIGHT ALIGNED OVERLAY) */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex justify-end">
          <div className="max-w-md w-full bg-slate-900 border-l border-slate-800 text-slate-100 h-full flex flex-col shadow-2xl relative">
            
            {/* Drawer Close icon */}
            <div className="p-5 border-b border-slate-800 flex justify-between items-center bg-slate-950/40">
              <div className="flex items-center gap-1.5 text-cyan-400 font-bold">
                <ShoppingCart className="h-5 w-5" />
                <span>{language === 'en' ? t.cartLabelEn : t.cartLabelSo}</span>
              </div>
              <button 
                onClick={() => setCartOpen(false)}
                className="p-2 rounded-full hover:bg-slate-800 text-slate-400"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Cart Items listing area */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20 text-slate-500 space-y-3">
                  <ShoppingCart className="h-10 w-10 text-slate-700 animate-bounce" />
                  <p className="text-sm font-mono">{language === 'en' ? 'Basket Empty' : 'Kalluunkaaga waa madhan yahay'}</p>
                </div>
              ) : (
                cart.map(item => (
                  <div key={item.product.id} className="p-3 bg-slate-950/40 border border-slate-850 rounded-2xl flex gap-3 text-xs items-center justify-between">
                    <img src={item.product.image} className="w-12 h-12 rounded-lg object-cover" alt="" />
                    <div className="flex-1 space-y-0.5">
                      <p className="font-bold text-white line-clamp-1">{language === 'so' ? item.product.nameSo : item.product.name}</p>
                      <p className="text-[10px] text-cyan-400 font-bold">${item.product.price} / item</p>
                    </div>

                    <div className="flex items-center gap-1.5 border border-slate-800 rounded-lg p-1">
                      <button onClick={() => updateCartQuantity(item.product.id, -1)} className="p-1 hover:text-white"><Minus className="h-3 w-3" /></button>
                      <span className="font-bold font-mono text-white text-[11px] px-1">{item.quantity}</span>
                      <button onClick={() => updateCartQuantity(item.product.id, 1)} className="p-1 hover:text-white"><Plus className="h-3 w-3" /></button>
                    </div>

                    <button 
                      onClick={() => handleRemoveFromCart(item.product.id)}
                      className="text-rose-500 hover:text-rose-400 p-1 bg-slate-900 border border-slate-800 rounded-lg ml-1"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Checkout control billing */}
            {cart.length > 0 && (
              <div className="p-5 border-t border-slate-800 bg-slate-950/40 space-y-4">
                
                <div className="space-y-1">
                  <div className="flex justify-between text-xs text-slate-400">
                    <span>Subtotal</span>
                    <span>${cartTotalAmount}</span>
                  </div>
                  <div className="flex justify-between text-xs text-slate-450">
                    <span>Mogadishu Shipping Fee</span>
                    <span className="text-emerald-400 font-bold">FREE</span>
                  </div>
                  <div className="flex justify-between text-base font-black text-white pt-2 border-t border-slate-850">
                    <span>Total Amount</span>
                    <span>${cartTotalAmount}</span>
                  </div>
                </div>

                {/* Secure billing Form */}
                <div className="space-y-3 pt-2">
                  <p className="text-[10px] uppercase font-mono font-bold text-cyan-400">Delivery Information</p>
                  
                  <div className="space-y-2 text-xs">
                    <input 
                      id="checkout-phone"
                      type="text" 
                      placeholder="Somali Phone (e.g. +252 615...)" 
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 focus:outline-none focus:border-cyan-400 text-slate-200"
                    />
                    <input 
                      id="checkout-address"
                      type="text" 
                      placeholder="Delivery Address (e.g. Mogadishu Hodan)" 
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 focus:outline-none focus:border-cyan-400 text-slate-200"
                    />
                  </div>
                </div>

                <div className="flex gap-2.5">
                  <button 
                    onClick={() => {
                      const phoneEl = document.getElementById('checkout-phone') as HTMLInputElement;
                      const addrEl = document.getElementById('checkout-address') as HTMLInputElement;
                      if (!phoneEl?.value.trim() || !addrEl?.value.trim()) {
                        showToast("Delivery address and phone are required", "Fadlan buuxi macluumaadka boostada", "warning");
                      } else {
                        handleCheckout(addrEl.value, phoneEl.value);
                      }
                    }}
                    className="flex-1 py-3 bg-gradient-to-r from-cyan-400 via-sky-500 to-indigo-600 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-1 shadow-lg shadow-cyan-500/20"
                  >
                    <CheckCircle className="h-4.5 w-4.5" />
                    <span>{language === 'en' ? 'PAY & CONFIRM ORDER' : 'XAQIIQI DALABKA'}</span>
                  </button>
                </div>

              </div>
            )}

          </div>
        </div>
      )}

      {/* CHATBOT FLOATING CHATBOX ASSISTANT (RIGHT BOTTOM DRAWER) */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end">
        
        {/* Toggle Button */}
        <button 
          id="chat-trigger-btn"
          onClick={() => setChatbotOpen(!chatbotOpen)}
          className="h-14 w-14 rounded-full bg-gradient-to-tr from-cyan-500 via-sky-400 to-indigo-600 text-white shadow-[0_10px_35px_rgba(6,182,212,0.4)] hover:shadow-cyan-400/50 flex items-center justify-center transition-all duration-300 hover:scale-105"
        >
          {chatbotOpen ? <X className="h-6 w-6" /> : <Bot className="h-6 w-6 animate-pulse" />}
        </button>

        {/* Chat box container */}
        {chatbotOpen && (
          <div className="w-80 sm:w-96 rounded-2xl shadow-2xl border mb-3 overflow-hidden h-[460px] flex flex-col glassmorphism-dark text-slate-200 border-slate-800">
            
            {/* Header */}
            <div className="p-3.5 bg-slate-950/60 border-b border-slate-805 flex justify-between items-center text-xs">
              <div className="flex items-center gap-2">
                <div className="h-7 w-7 rounded-full bg-gradient-to-br from-cyan-400 to-indigo-600 flex items-center justify-center text-white font-black animate-spin-slow">
                  🤖
                </div>
                <div>
                  <p className="font-bold text-white">SomTech AI Help desk</p>
                  <p className="text-[9px] text-emerald-400">Available English & Somali</p>
                </div>
              </div>
              <span className="px-2 py-0.5 rounded bg-slate-800 font-mono text-[9px] text-slate-400">ONLINE</span>
            </div>

            {/* Message historical deck */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {chatMessages.map(msg => (
                <div 
                  key={msg.id} 
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`p-3 max-w-[85%] rounded-xl text-xs space-y-0.5 ${
                    msg.sender === 'user' 
                      ? 'bg-cyan-500 text-white rounded-br-none font-bold' 
                      : 'bg-slate-950/60 border border-slate-850 rounded-bl-none text-slate-100'
                  }`}>
                    <p>{msg.text}</p>
                    <span className="text-[8px] text-slate-400 block text-right">{msg.timestamp}</span>
                  </div>
                </div>
              ))}
              
              {isChatTyping && (
                <div className="flex justify-start">
                  <div className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-850 text-xs text-slate-400 font-mono tracking-widest flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                    <span>SomTech Thinking...</span>
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Chat form fields */}
            <form onSubmit={handleSendChatMessage} className="p-3 bg-slate-950/60 border-t border-slate-805 flex gap-2">
              <input
                type="text"
                placeholder={language === 'en' ? 'Ask question about laptop, price...' : 'Weydii wax ku saabsan awoodda alaabta...'}
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-cyan-400 text-slate-100 placeholder-slate-500"
              />
              <button 
                type="submit"
                className="p-2.5 bg-cyan-500 hover:bg-cyan-600 text-white rounded-xl"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>

          </div>
        )}

      </div>

      {/* FOOTER AREA */}
      <footer className="mt-20 border-t border-slate-900 py-12 text-slate-505 bg-slate-950 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          
          <div className="space-y-3">
            <div className="font-bold text-lg text-white">SomTech Marketplace</div>
            <p className="text-slate-400">Leading secure technology trading platform in East Africa. Interactive 3D shopping and AI-grounded catalog support.</p>
          </div>

          <div className="space-y-3">
            <p className="font-black text-slate-200">Catalog categories</p>
            <ul className="space-y-1.5 text-slate-400">
              <li>Apple Mobiles & MacBooks</li>
              <li>Galaxy S24 Ultra & Fold</li>
              <li>Tecno & Infinix Pro Series</li>
              <li>High-Density iPads & Laptops</li>
            </ul>
          </div>

          <div className="space-y-3">
            <p className="font-black text-slate-200">Shipping Policies</p>
            <ul className="space-y-1.5 text-slate-400">
              <li>Mogadishu Express (Free)</li>
              <li>Hargeisa Local Delivery (Free)</li>
              <li>Kismayo, Garowe, Baidoa ($10 Flat)</li>
              <li>12-Month Quality Guarantee</li>
            </ul>
          </div>

          <div className="space-y-3">
            <p className="font-black text-slate-200">Multi-language Switcher</p>
            <p className="text-slate-400">Seamless switching between Soomaali and English languages for accurate specifications and invoice checkouts.</p>
            <button 
              onClick={toggleLanguage}
              className="mt-1 px-3.5 py-1.5 border border-slate-800 hover:border-cyan-500 rounded bg-slate-900 text-cyan-400"
            >
              Toggle Somali &lt;=&gt; English
            </button>
          </div>

        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-6 border-t border-slate-900/40 text-center text-slate-500">
          <p>© 2026 SomTech Marketplace Ltd. All technical parameters verified in Mogadishu & Hargeisa.</p>
        </div>
      </footer>

    </div>
  );
}
