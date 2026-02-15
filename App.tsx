
import React, { useState, createContext, useContext, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Link, useNavigate, useLocation, useParams } from 'react-router-dom';
import { ShoppingCart, User, Menu, X, Instagram, Facebook, Phone, Mail, MapPin, Search, Trash2, Plus, Minus, CheckCircle, ChevronRight, LogIn, LayoutDashboard, LogOut, Zap, Scale, Truck } from 'lucide-react';
import { Product, CartItem, Category, User as UserType, ProductVariation } from './types';
import { MOCK_PRODUCTS } from './constants';

// --- Contexts ---
interface CartContextType {
  cart: CartItem[];
  addToCart: (product: Product, variation?: ProductVariation) => void;
  removeFromCart: (cartItemId: string) => void;
  updateQuantity: (cartItemId: string, delta: number) => void;
  clearCart: () => void;
  total: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within CartProvider");
  return context;
};

interface AuthContextType {
  user: UserType | null;
  login: (email: string) => void;
  logout: () => void;
  isAdmin: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
};

// --- Components ---

const Header: React.FC = () => {
  const { cart } = useCart();
  const { user, isAdmin, logout } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const navLinks = [
    { name: 'হোম', path: '/' },
    { name: 'সব পণ্য', path: '/shop' },
    { name: 'আমাদের সম্পর্কে', path: '/about' },
    { name: 'যোগাযোগ', path: '/contact' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-stone-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-2">
          <div className="w-10 h-10 bg-emerald-600 rounded-lg flex items-center justify-center text-white font-bold text-xl en-font">T</div>
          <span className="text-2xl font-bold tracking-tight text-emerald-800 brand-font en-font">Tawfiqia Shop</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm font-semibold transition-colors hover:text-emerald-600 ${
                location.pathname === link.path ? 'text-emerald-600' : 'text-stone-600'
              }`}
            >
              {link.name}
            </Link>
          ))}
          {isAdmin && (
            <Link to="/admin" className="text-sm font-semibold text-amber-700 hover:text-amber-800 flex items-center">
              <LayoutDashboard className="w-4 h-4 mr-1" /> অ্যাডমিন
            </Link>
          )}
        </nav>

        <div className="flex items-center space-x-5">
          <Link to="/cart" className="relative p-2 hover:bg-stone-50 rounded-full transition-colors group">
            <ShoppingCart className="w-6 h-6 text-stone-700 group-hover:text-emerald-600" />
            {cartCount > 0 && (
              <span className="absolute top-0 right-0 bg-emerald-600 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-white en-font">
                {cartCount}
              </span>
            )}
          </Link>

          {user ? (
            <div className="flex items-center space-x-4">
              <div className="hidden sm:block text-right">
                <p className="text-xs font-bold text-stone-900">{user.name}</p>
                <button onClick={logout} className="text-[10px] text-stone-500 hover:text-red-500 uppercase tracking-widest font-bold">লগআউট</button>
              </div>
              <div className="w-9 h-9 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-700 font-bold border border-emerald-200 en-font">
                {user.name.charAt(0)}
              </div>
            </div>
          ) : (
            <Link to="/login" className="hidden sm:flex items-center text-sm font-semibold text-stone-700 hover:text-emerald-600 transition-colors">
              <LogIn className="w-4 h-4 mr-1" /> লগইন
            </Link>
          )}

          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden p-2 text-stone-700">
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-20 left-0 w-full bg-white border-b border-stone-100 shadow-xl py-6 px-4 flex flex-col space-y-4">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setIsMenuOpen(false)}
              className="text-lg font-bold text-stone-800"
            >
              {link.name}
            </Link>
          ))}
          {!user && (
            <Link to="/login" onClick={() => setIsMenuOpen(false)} className="text-lg font-bold text-emerald-600 flex items-center">
              <LogIn className="w-5 h-5 mr-2" /> লগইন
            </Link>
          )}
          {isAdmin && (
            <Link to="/admin" onClick={() => setIsMenuOpen(false)} className="text-lg font-bold text-amber-700">
              অ্যাডমিন প্যানেল
            </Link>
          )}
        </div>
      )}
    </header>
  );
};

const Footer: React.FC = () => (
  <footer className="bg-stone-900 text-stone-300 pt-20 pb-10">
    <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
      <div className="space-y-6">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-emerald-600 rounded flex items-center justify-center text-white font-bold en-font">T</div>
          <span className="text-2xl font-bold tracking-tight text-white brand-font en-font">Tawfiqia Shop</span>
        </div>
        <p className="text-stone-400 text-sm leading-relaxed font-medium">
          সারা বাংলাদেশে ১০০% অর্গানিক এবং রাসায়নিক মুক্ত খাদ্য পণ্য সরবরাহে প্রতিশ্রুতিবদ্ধ। আমাদের লক্ষ্য হলো বিশুদ্ধ পুষ্টির মাধ্যমে একটি সুস্থ জীবনধারা প্রচার করা।
        </p>
        <div className="flex space-x-4">
          <a href="#" className="p-2 bg-stone-800 rounded-full hover:bg-emerald-600 transition-colors"><Facebook className="w-5 h-5" /></a>
          <a href="#" className="p-2 bg-stone-800 rounded-full hover:bg-emerald-600 transition-colors"><Instagram className="w-5 h-5" /></a>
        </div>
      </div>

      <div>
        <h4 className="text-white font-bold mb-6 text-lg">দ্রুত লিঙ্ক</h4>
        <ul className="space-y-4 text-sm font-medium">
          <li><Link to="/shop" className="hover:text-emerald-500 transition-colors">সব পণ্য দেখুন</Link></li>
          <li><Link to="/about" className="hover:text-emerald-500 transition-colors">আমাদের খামার</Link></li>
          <li><Link to="/contact" className="hover:text-emerald-500 transition-colors">যোগাযোগ করুন</Link></li>
        </ul>
      </div>

      <div>
        <h4 className="text-white font-bold mb-6 text-lg">আমাদের স্টোর</h4>
        <ul className="space-y-4 text-sm font-medium">
           <li><Link to="/shop" className="hover:text-emerald-500 transition-colors">তাজা পণ্যসমূহ</Link></li>
           <li><Link to="/shop" className="hover:text-emerald-500 transition-colors">নতুন কালেকশন</Link></li>
        </ul>
      </div>

      <div>
        <h4 className="text-white font-bold mb-6 text-lg">স্টোর তথ্য</h4>
        <ul className="space-y-4 text-sm font-medium">
          <li className="flex items-start">
            <MapPin className="w-5 h-5 mr-3 text-emerald-500 shrink-0" />
            <span>১২৩ মিরপুর রোড, ঢাকা ১২১৬, বাংলাদেশ</span>
          </li>
          <li className="flex items-center">
            <Phone className="w-5 h-5 mr-3 text-emerald-500" />
            <span className="en-font">+880 1712-345678</span>
          </li>
          <li className="flex items-center">
            <Mail className="w-5 h-5 mr-3 text-emerald-500" />
            <span className="en-font">hello@tawfiqia.com</span>
          </li>
        </ul>
      </div>
    </div>
    <div className="max-w-7xl mx-auto px-4 mt-20 pt-8 border-t border-stone-800 text-center text-xs text-stone-500 uppercase tracking-widest font-bold">
      &copy; {new Date().getFullYear()} <span className="en-font">Tawfiqia Shop</span>. বিশুদ্ধ খাবার, সুস্থ জীবন।
    </div>
  </footer>
);

// --- Pages ---

const HomePage: React.FC = () => {
  const featured = MOCK_PRODUCTS;

  return (
    <div className="space-y-24 pb-20">
      {/* Hero Banner */}
      <section className="relative h-[85vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center">
          <div className="absolute inset-0 bg-stone-900/40 backdrop-brightness-75"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 text-white">
          <span className="inline-block px-4 py-1.5 bg-emerald-600 rounded-full text-xs font-bold uppercase tracking-widest mb-6">১০০% অর্গানিক এবং রাসায়নিক মুক্ত</span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-8 max-w-4xl">
            বিশুদ্ধ খাবার, <br />
            <span className="text-emerald-400">সুস্থ জীবন</span>
          </h1>
          <p className="text-lg md:text-xl text-stone-100 max-w-2xl mb-10 font-semibold leading-relaxed">
            প্রকৃতির সেরা উপহারগুলো খুঁজে নিন। আমরা বাংলাদেশের খামার থেকে সরাসরি আপনার দ্বারে পৌঁছে দিচ্ছি সবচেয়ে তাজা এবং খাঁটি অর্গানিক খাবার।
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/shop" className="px-10 py-5 bg-emerald-600 hover:bg-emerald-700 transition-all rounded-xl font-bold text-center shadow-lg shadow-emerald-900/20 text-lg">
              সব পণ্য দেখুন
            </Link>
            <Link to="/about" className="px-10 py-5 bg-white/10 backdrop-blur-md hover:bg-white/20 transition-all rounded-xl font-bold text-center text-lg">
              আমাদের লক্ষ্য
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products Section (Flat List) */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="text-center mb-16">
          <span className="text-emerald-600 font-bold text-sm uppercase tracking-[0.2em]">সেরা কালেকশন</span>
          <h2 className="text-5xl font-bold text-stone-900 mt-3">আমাদের পণ্যসমূহ</h2>
          <p className="text-stone-500 font-semibold mt-4">নিচে আমাদের সব অর্গানিক পণ্যের তালিকা দেওয়া হলো</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Benefits Section */}
      <section className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-12">
        <div className="text-center space-y-4">
          <div className="w-20 h-20 bg-amber-100 text-amber-700 rounded-3xl flex items-center justify-center mx-auto mb-6 transform rotate-3">
            <CheckCircle className="w-10 h-10" />
          </div>
          <h3 className="text-2xl font-bold">১০০% অর্গানিক</h3>
          <p className="text-stone-500 text-base font-medium leading-relaxed">কোনো কীটনাশক, কোনো সিন্থেটিক সার বা রাসায়নিক নেই। প্রতিটি গ্রাসে পাবেন প্রকৃতির বিশুদ্ধতা।</p>
        </div>
        <div className="text-center space-y-4">
          <div className="w-20 h-20 bg-emerald-100 text-emerald-700 rounded-3xl flex items-center justify-center mx-auto mb-6 transform -rotate-3">
            <CheckCircle className="w-10 h-10" />
          </div>
          <h3 className="text-2xl font-bold">সরাসরি খামার থেকে</h3>
          <p className="text-stone-500 text-base font-medium leading-relaxed">দ্রুত ডেলিভারির মাধ্যমে স্থানীয় খামার থেকে আপনার বাড়িতে তাজা পণ্য পৌঁছে দেওয়া হয়।</p>
        </div>
        <div className="text-center space-y-4">
          <div className="w-20 h-20 bg-blue-100 text-blue-700 rounded-3xl flex items-center justify-center mx-auto mb-6 transform rotate-3">
            <CheckCircle className="w-10 h-10" />
          </div>
          <h3 className="text-2xl font-bold">নির্ভরযোগ্য উৎস</h3>
          <p className="text-stone-500 text-base font-medium leading-relaxed">প্রতিটি পণ্যের গুণগত মান নিশ্চিত করে আমরা সরাসরি সঠিক উৎস থেকে সংগ্রহ করি।</p>
        </div>
      </section>

      {/* Reviews */}
      <section className="max-w-4xl mx-auto px-4 text-center py-20 bg-stone-100 rounded-[3rem] border border-stone-200">
        <h2 className="text-4xl font-bold mb-12">ক্রেতারা কী বলছেন</h2>
        <div className="space-y-12">
          <div className="px-8">
            <p className="text-2xl font-medium italic text-stone-700 mb-6 leading-relaxed">"তৌফিকিয়া শপ আমাদের খাদ্যাভ্যাস বদলে দিয়েছে। তাদের অর্গানিক চাল এবং মধুর মান ঢাকায় অতুলনীয়। যে কোনো সচেতন পরিবারের জন্য অবশ্যই সুপারিশযোগ্য!"</p>
            <p className="font-bold text-emerald-700 text-xl">— মো. রফিকুল ইসলাম, উত্তরা</p>
          </div>
        </div>
      </section>
    </div>
  );
};

const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const minPrice = product.variations ? Math.min(...product.variations.map(v => v.price)) : product.price;
  const maxPrice = product.variations ? Math.max(...product.variations.map(v => v.price)) : product.price;

  const handleBuyNow = (e: React.MouseEvent) => {
    e.preventDefault();
    const variation = product.variations ? product.variations[0] : undefined;
    addToCart(product, variation);
    navigate('/checkout');
  };

  return (
    <div className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 border border-stone-100 flex flex-col">
      <Link to={`/product/${product.id}`} className="relative h-64 overflow-hidden block">
        <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
      </Link>
      <div className="p-6 flex flex-col flex-grow">
        <Link to={`/product/${product.id}`} className="block mb-2">
          <h3 className="text-xl font-bold text-stone-900 group-hover:text-emerald-700 transition-colors line-clamp-1">{product.name}</h3>
        </Link>
        <div className="mt-auto pt-4 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl font-bold text-emerald-700 en-font">
                {minPrice === maxPrice ? `৳${minPrice}` : `৳${minPrice} - ৳${maxPrice}`}
              </p>
              {product.variations && (
                <p className="text-[10px] text-stone-400 font-bold uppercase tracking-widest mt-1 flex items-center">
                  <Scale className="w-3 h-3 mr-1" /> {product.variations.length} টি সাইজ উপলব্ধ
                </p>
              )}
            </div>
            <Link 
              to={`/product/${product.id}`}
              className="w-12 h-12 bg-stone-100 hover:bg-emerald-600 hover:text-white text-stone-600 rounded-2xl flex items-center justify-center transition-all duration-300 shadow-sm active:scale-90"
              title="বিস্তারিত দেখুন"
            >
              <ChevronRight className="w-6 h-6" />
            </Link>
          </div>
          <button 
            onClick={handleBuyNow}
            className="w-full py-3 bg-emerald-600 hover:bg-stone-900 text-white rounded-xl font-bold text-sm transition-all duration-300 flex items-center justify-center shadow-lg shadow-emerald-600/10"
          >
            <Zap className="w-4 h-4 mr-2" /> সরাসরি অর্ডার
          </button>
        </div>
      </div>
    </div>
  );
};

const ShopPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = MOCK_PRODUCTS.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-8">
        <div>
          <h1 className="text-5xl font-bold text-stone-900 mb-4">সব পণ্যসমূহ</h1>
          <p className="text-stone-500 max-w-xl font-semibold text-lg">আমাদের প্রিমিয়াম অর্গানিক পণ্যের তালিকা নিচে এক এক করে দেওয়া আছে।</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400 w-5 h-5" />
            <input 
              type="text" 
              placeholder="পণ্য খুঁজুন..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 pr-6 py-4 bg-white border border-stone-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 outline-none w-full sm:w-80 font-medium"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {filtered.length > 0 ? (
          filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <div className="col-span-full py-32 text-center text-stone-400">
            <div className="w-20 h-20 bg-stone-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Search className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-bold text-stone-900 mb-2">কোনো পণ্য পাওয়া যায়নি</h3>
            <p className="font-semibold">অনুগ্রহ করে আপনার অনুসন্ধান পরিবর্তন করুন।</p>
          </div>
        )}
      </div>
    </div>
  );
};

const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [selectedVariation, setSelectedVariation] = useState<ProductVariation | null>(null);
  const [aiTip, setAiTip] = useState<string | null>(null);
  const [loadingTip, setLoadingTip] = useState(false);

  useEffect(() => {
    const found = MOCK_PRODUCTS.find(p => p.id === id);
    if (found) {
      setProduct(found);
      if (found.variations && found.variations.length > 0) {
        setSelectedVariation(found.variations[0]);
      }
      loadAiTip(found.name);
    }
  }, [id]);

  const loadAiTip = async (name: string) => {
    setLoadingTip(true);
    const { getAIFoodAdvice } = await import('./geminiService');
    const tip = await getAIFoodAdvice(name);
    setAiTip(tip);
    setLoadingTip(false);
  };

  const handleBuyNow = () => {
    if (!product) return;
    for(let i=0; i<quantity; i++) addToCart(product, selectedVariation || undefined);
    navigate('/checkout');
  };

  const displayPrice = selectedVariation ? selectedVariation.price : (product?.price || 0);

  if (!product) return <div className="py-20 text-center font-bold text-2xl">লোড হচ্ছে...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-20">
      <button onClick={() => navigate(-1)} className="mb-12 flex items-center text-stone-500 hover:text-emerald-600 font-bold uppercase tracking-widest text-xs en-font">
        <Minus className="mr-2 w-4 h-4 rotate-90" /> GO BACK
      </button>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
        <div className="aspect-square rounded-[3rem] overflow-hidden bg-stone-100 shadow-2xl border border-stone-200">
          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
        </div>

        <div className="space-y-10">
          <div>
            <h1 className="text-5xl font-extrabold text-stone-900 leading-tight mb-4">{product.name}</h1>
            <p className="text-4xl font-bold text-emerald-700 en-font">৳{displayPrice}</p>
          </div>

          {/* Variation Selection */}
          {product.variations && (
            <div className="space-y-4">
              <h3 className="font-bold text-stone-900 uppercase tracking-widest text-sm flex items-center">
                <Scale className="w-4 h-4 mr-2 text-emerald-600" /> সাইজ/পরিমাণ নির্বাচন করুন
              </h3>
              <div className="flex flex-wrap gap-3">
                {product.variations.map((v) => (
                  <button
                    key={v.label}
                    onClick={() => setSelectedVariation(v)}
                    className={`px-6 py-3 rounded-2xl font-bold text-base transition-all border ${
                      selectedVariation?.label === v.label
                        ? 'bg-emerald-600 text-white border-emerald-600 shadow-lg shadow-emerald-600/20'
                        : 'bg-white text-stone-600 border-stone-200 hover:border-emerald-500 hover:text-emerald-600'
                    }`}
                  >
                    {v.label} - ৳{v.price}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="space-y-4">
            <h3 className="font-bold text-stone-900 uppercase tracking-widest text-sm">বিবরণ</h3>
            <p className="text-stone-600 leading-relaxed text-xl font-medium">{product.description}</p>
          </div>

          {/* AI Tip Box */}
          <div className="bg-emerald-50 border border-emerald-100 p-8 rounded-[2rem] relative overflow-hidden shadow-inner">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <CheckCircle className="w-20 h-20 text-emerald-800" />
            </div>
            <h4 className="flex items-center text-emerald-800 font-bold mb-4 uppercase tracking-widest text-xs">
              <span className="w-2 h-2 bg-emerald-600 rounded-full mr-2 animate-pulse"></span>
              বিশেষজ্ঞ খাদ্য পরামর্শ (এআই দ্বারা চালিত)
            </h4>
            {loadingTip ? (
              <div className="animate-pulse space-y-2">
                <div className="h-4 bg-emerald-200 rounded w-full"></div>
                <div className="h-4 bg-emerald-200 rounded w-3/4"></div>
              </div>
            ) : (
              <p className="text-emerald-800 text-lg font-semibold leading-relaxed drop-shadow-sm">{aiTip}</p>
            )}
          </div>

          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row gap-6 items-center">
              <div className="flex items-center bg-stone-100 rounded-2xl px-4 py-2 border border-stone-200">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-2 hover:text-emerald-600 transition-colors"
                >
                  <Minus className="w-6 h-6" />
                </button>
                <span className="w-16 text-center font-bold text-2xl en-font">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-2 hover:text-emerald-600 transition-colors"
                >
                  <Plus className="w-6 h-6" />
                </button>
              </div>
              <button 
                onClick={() => {
                  for(let i=0; i<quantity; i++) addToCart(product, selectedVariation || undefined);
                  navigate('/cart');
                }}
                className="flex-grow w-full py-5 bg-stone-100 text-stone-900 border-2 border-stone-200 rounded-2xl font-bold text-xl hover:bg-stone-200 transition-all active:scale-95"
              >
                কার্টে যোগ করুন
              </button>
            </div>
            
            <button 
              onClick={handleBuyNow}
              className="w-full py-6 bg-emerald-600 text-white rounded-2xl font-bold text-2xl hover:bg-stone-900 transition-all shadow-xl shadow-emerald-600/20 active:scale-95 flex items-center justify-center"
            >
              <Zap className="w-6 h-6 mr-3" /> সরাসরি অর্ডার করুন • <span className="en-font ml-2">৳{displayPrice * quantity}</span>
            </button>
          </div>

          <div className="pt-10 border-t border-stone-200 grid grid-cols-2 gap-6 text-base font-bold text-stone-600">
            <div className="flex items-center">
              <CheckCircle className="w-6 h-6 mr-3 text-emerald-500" />
              ১০০% অর্গানিক সার্টিফাইড
            </div>
            <div className="flex items-center">
              <CheckCircle className="w-6 h-6 mr-3 text-emerald-500" />
              তাজা ডেলিভারি
            </div>
            <div className="flex items-center">
              <CheckCircle className="w-6 h-6 mr-3 text-emerald-500" />
              ক্যাশ অন ডেলিভারি
            </div>
            <div className="flex items-center">
              <CheckCircle className="w-6 h-6 mr-3 text-emerald-500" />
              নিরাপদ পেমেন্ট
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const CartPage: React.FC = () => {
  const { cart, removeFromCart, updateQuantity, total } = useCart();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-40 text-center">
        <div className="w-32 h-32 bg-stone-100 rounded-full flex items-center justify-center mx-auto mb-10 border border-stone-200 shadow-inner">
          <ShoppingCart className="w-16 h-16 text-stone-300" />
        </div>
        <h2 className="text-4xl font-extrabold text-stone-900 mb-4">আপনার কার্ট খালি</h2>
        <p className="text-stone-500 mb-12 font-semibold text-lg">মনে হচ্ছে আপনি এখনও আপনার কার্টে কিছু যোগ করেননি।</p>
        <Link to="/shop" className="px-10 py-5 bg-emerald-600 text-white rounded-2xl font-bold inline-block hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-600/20 text-lg">
          পণ্য দেখুন
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-20">
      <h1 className="text-5xl font-extrabold text-stone-900 mb-12">আমার কার্ট</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
        <div className="lg:col-span-2 space-y-8">
          {cart.map((item) => {
            const cartItemId = `${item.id}-${item.selectedVariation?.label || 'default'}`;
            const itemPrice = item.selectedVariation ? item.selectedVariation.price : item.price;
            
            return (
              <div key={cartItemId} className="flex flex-col sm:flex-row gap-8 bg-white p-8 rounded-[2rem] shadow-sm border border-stone-100 transition-all hover:shadow-xl group">
                <div className="w-32 h-32 rounded-2xl overflow-hidden shrink-0 border border-stone-100">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover transition-transform group-hover:scale-110" />
                </div>
                <div className="flex-grow space-y-2">
                  <div className="flex justify-between">
                    <div>
                      <h3 className="text-2xl font-extrabold text-stone-900">{item.name}</h3>
                      {item.selectedVariation && (
                        <p className="text-sm font-bold text-emerald-600 mt-1 flex items-center">
                          <Scale className="w-4 h-4 mr-1" /> {item.selectedVariation.label}
                        </p>
                      )}
                    </div>
                    <button onClick={() => removeFromCart(cartItemId)} className="text-stone-300 hover:text-red-500 transition-colors">
                      <Trash2 className="w-6 h-6" />
                    </button>
                  </div>
                  <div className="flex items-center justify-between mt-6">
                    <div className="flex items-center bg-stone-50 rounded-xl px-2 py-1 border border-stone-200">
                      <button onClick={() => updateQuantity(cartItemId, -1)} className="p-2 text-stone-400 hover:text-emerald-600">
                        <Minus className="w-5 h-5" />
                      </button>
                      <span className="w-12 text-center font-bold text-xl en-font">{item.quantity}</span>
                      <button onClick={() => updateQuantity(cartItemId, 1)} className="p-2 text-stone-400 hover:text-emerald-600">
                        <Plus className="w-5 h-5" />
                      </button>
                    </div>
                    <p className="text-2xl font-bold text-emerald-700 en-font">৳{itemPrice * item.quantity}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="space-y-8">
          <div className="bg-stone-900 text-white p-10 rounded-[2.5rem] shadow-2xl border border-stone-800">
            <h3 className="text-2xl font-extrabold mb-8 drop-shadow-md">অর্ডারের সারসংক্ষেপ</h3>
            <div className="space-y-6 text-stone-400 font-bold text-lg en-font">
              <div className="flex justify-between">
                <span className="font-bengali">উপমোট</span>
                <span className="text-white">৳{total}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-bengali">শিপিং</span>
                <span className="text-white">৳60</span>
              </div>
              <div className="pt-6 border-t border-stone-800 flex justify-between">
                <span className="text-lg font-bold text-white uppercase tracking-widest font-bengali">মোট</span>
                <span className="text-4xl font-bold text-emerald-400">৳{total + 60}</span>
              </div>
            </div>
            <button 
              onClick={() => navigate('/checkout')}
              className="w-full mt-10 py-5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-2xl font-bold text-xl transition-all shadow-xl shadow-emerald-900/40 flex items-center justify-center active:scale-95"
            >
              চেকআউট <ChevronRight className="ml-2 w-6 h-6" />
            </button>
          </div>
          <div className="p-8 bg-stone-100 rounded-[2rem] text-base font-bold text-stone-500 leading-relaxed text-center border border-stone-200">
            ৳২০০০ এর বেশি অর্ডারে ফ্রি শিপিং! <br />
            <span className="en-font text-sm opacity-75">Estimated: 24-48 Hours</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const CheckoutPage: React.FC = () => {
  const { total, clearCart } = useCart();
  const navigate = useNavigate();
  const [isOrdered, setIsOrdered] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsOrdered(true);
    setTimeout(() => {
      clearCart();
      navigate('/');
    }, 3000);
  };

  if (isOrdered) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-40 text-center">
        <div className="w-32 h-32 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-10 shadow-lg shadow-emerald-600/10">
          <CheckCircle className="w-16 h-16 animate-bounce" />
        </div>
        <h2 className="text-5xl font-extrabold text-stone-900 mb-4">অর্ডার সফল হয়েছে!</h2>
        <p className="text-stone-600 mb-12 font-bold text-xl">তৌফিকিয়া শপ বেছে নেওয়ার জন্য ধন্যবাদ। আপনার বিশুদ্ধ ও স্বাস্থ্যকর খাবার পথেই আছে।</p>
        <p className="text-sm text-stone-400 font-bold uppercase tracking-widest">হোমপেজে ফিরে যাচ্ছি...</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-20">
      <h1 className="text-5xl font-extrabold text-stone-900 mb-12">চেকআউট</h1>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-16">
        <div className="space-y-10">
          <div className="space-y-6">
            <h3 className="text-xl font-bold uppercase tracking-widest text-xs text-stone-400">শিপিং তথ্য</h3>
            <div className="grid grid-cols-1 gap-4 font-medium">
              <input type="text" placeholder="পুরো নাম" required className="w-full p-4 bg-stone-50 border border-stone-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500 transition-all" />
              <input type="tel" placeholder="ফোন নম্বর" required className="w-full p-4 bg-stone-50 border border-stone-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500 transition-all en-font" />
              <input type="email" placeholder="ইমেইল ঠিকানা" required className="w-full p-4 bg-stone-50 border border-stone-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500 transition-all en-font" />
              <textarea placeholder="সম্পূর্ণ ডেলিভারি ঠিকানা" required rows={4} className="w-full p-4 bg-stone-50 border border-stone-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500 transition-all"></textarea>
            </div>
          </div>
        </div>

        <div className="space-y-10">
          <div className="space-y-6">
            <h3 className="text-xl font-bold uppercase tracking-widest text-xs text-stone-400">পেমেন্ট পদ্ধতি</h3>
            <div className="bg-emerald-50 border-2 border-emerald-500 p-8 rounded-3xl shadow-sm flex items-start">
              <div className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center text-emerald-600 mr-4 shrink-0">
                <Truck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-extrabold text-emerald-800 text-lg mb-1">ক্যাশ অন ডেলিভারি</h4>
                <p className="text-emerald-700 text-sm font-semibold leading-relaxed">
                  পণ্য হাতে পাওয়ার পর মূল্য পরিশোধ করুন। বর্তমানে আমরা শুধুমাত্র ক্যাশ অন ডেলিভারি সাপোর্ট করছি।
                </p>
              </div>
            </div>
          </div>

          <div className="bg-stone-100 p-8 rounded-3xl border border-stone-200 shadow-sm">
            <div className="flex justify-between items-center mb-6 font-bold text-xl">
              <span className="text-stone-500">মোট পরিমাণ</span>
              <span className="text-3xl text-emerald-700 en-font">৳{total + 60}</span>
            </div>
            <button 
              type="submit"
              className="w-full py-5 bg-emerald-600 text-white rounded-2xl font-bold text-xl hover:bg-emerald-700 transition-all shadow-xl shadow-emerald-600/20 active:scale-95 flex items-center justify-center"
            >
              অর্ডার কনফার্ম করুন
            </button>
            <p className="text-center text-[10px] text-stone-400 font-bold uppercase tracking-widest mt-4">
              নিরাপদ এবং নির্ভরযোগ্য ডেলিভারি
            </p>
          </div>
        </div>
      </form>
    </div>
  );
};

const AboutPage: React.FC = () => (
  <div className="space-y-24 pb-24">
    <section className="bg-emerald-900 text-white py-32 text-center">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-6xl font-extrabold mb-8 drop-shadow-lg">আমাদের শুরু</h1>
        <p className="text-2xl text-emerald-100 leading-relaxed font-semibold">
          তৌফিকিয়া শপ একটি সাধারণ বিশ্বাস থেকে শুরু হয়েছিল: প্রত্যেকের এমন খাবারের সুযোগ থাকা উচিত যা প্রকৃতি ঠিক যেমনটি চেয়েছিল—বিশুদ্ধ, পুষ্টিকর এবং ক্ষতিকর উপাদান মুক্ত।
        </p>
      </div>
    </section>

    <section className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
      <div className="aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl border border-stone-200">
        <img src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover" />
      </div>
      <div className="space-y-10">
        <div className="space-y-6">
          <h2 className="text-4xl font-extrabold text-stone-900">আমাদের মিশন</h2>
          <p className="text-stone-600 text-xl leading-relaxed font-bold">
            উচ্চমানের, রাসায়নিক মুক্ত খাদ্য পণ্য সরবরাহের মাধ্যমে বাংলাদেশে অর্গানিক বিপ্লবে নেতৃত্ব দেওয়া এবং টেকসই ও নৈতিক চাষাবাদ করা স্থানীয় কৃষকদের সহায়তা করা।
          </p>
        </div>
        <div className="space-y-6">
          <h2 className="text-4xl font-extrabold text-stone-900">আমাদের ভিশন</h2>
          <p className="text-stone-600 text-xl leading-relaxed font-bold">
            একটি স্বাস্থ্যকর বাংলাদেশ যেখানে বিশুদ্ধ পুষ্টি প্রতিটি ঘরে পৌঁছে যাবে এবং রাসায়নিক বা প্রিজারভেটিভযুক্ত খাবারের ফলে হওয়া অসুস্থতামুক্ত জীবন গড়ে উঠবে।
          </p>
        </div>
      </div>
    </section>
  </div>
);

const ContactPage: React.FC = () => (
  <div className="max-w-7xl mx-auto px-4 py-20">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
      <div className="space-y-12">
        <div>
          <h1 className="text-6xl font-extrabold text-stone-900 mb-6 leading-tight">আমাদের সাথে যোগাযোগ করুন</h1>
          <p className="text-stone-500 text-xl font-bold">আমাদের পণ্য বা আপনার অর্ডার সম্পর্কে কোনো প্রশ্ন আছে? আমরা আপনাকে সাহায্য করতে এখানে আছি।</p>
        </div>

        <div className="space-y-8 font-bold">
          <div className="flex items-start">
            <div className="w-14 h-14 bg-emerald-100 rounded-2xl flex items-center justify-center text-emerald-600 shrink-0 mr-6 shadow-sm border border-emerald-200">
              <Phone className="w-7 h-7" />
            </div>
            <div>
              <h4 className="text-xl text-stone-900 mb-1 en-font">Phone</h4>
              <p className="text-stone-500 en-font text-lg">+880 1712-345678</p>
              <p className="text-stone-500 en-font text-lg">+880 1812-987654</p>
            </div>
          </div>
          <div className="flex items-start">
            <div className="w-14 h-14 bg-amber-100 rounded-2xl flex items-center justify-center text-amber-600 shrink-0 mr-6 shadow-sm border border-amber-200">
              <Mail className="w-7 h-7" />
            </div>
            <div>
              <h4 className="text-xl text-stone-900 mb-1 en-font">Email</h4>
              <p className="text-stone-500 en-font text-lg">hello@tawfiqia.com</p>
              <p className="text-stone-500 en-font text-lg">support@tawfiqia.com</p>
            </div>
          </div>
          <div className="flex items-start">
            <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 shrink-0 mr-6 shadow-sm border border-blue-200">
              <MapPin className="w-7 h-7" />
            </div>
            <div>
              <h4 className="text-xl text-stone-900 mb-1">স্টোর ঠিকানা</h4>
              <p className="text-stone-500 text-lg leading-relaxed">১২৩ মিরপুর রোড, সেক্টর ১০, ঢাকা ১২১৬, বাংলাদেশ</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white p-12 rounded-[3rem] shadow-2xl border border-stone-100">
        <form className="space-y-8 font-bold">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-stone-400">নাম</label>
              <input type="text" className="w-full p-4 bg-stone-50 border border-stone-200 rounded-2xl outline-none focus:ring-2 focus:ring-emerald-500 transition-all font-medium" />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-stone-400">ইমেইল</label>
              <input type="email" className="w-full p-4 bg-stone-50 border border-stone-200 rounded-2xl outline-none focus:ring-2 focus:ring-emerald-500 transition-all font-medium en-font" />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-stone-400">বিষয়</label>
            <input type="text" className="w-full p-4 bg-stone-50 border border-stone-200 rounded-2xl outline-none focus:ring-2 focus:ring-emerald-500 transition-all font-medium" />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-stone-400">বার্তা</label>
            <textarea rows={6} className="w-full p-4 bg-stone-50 border border-stone-200 rounded-2xl outline-none focus:ring-2 focus:ring-emerald-500 transition-all font-medium"></textarea>
          </div>
          <button className="w-full py-5 bg-emerald-600 text-white rounded-2xl font-bold text-xl hover:bg-emerald-700 transition-all shadow-xl shadow-emerald-600/20 active:scale-95">
            বার্তা পাঠান
          </button>
        </form>
      </div>
    </div>
  </div>
);

const LoginPage: React.FC = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    login(email);
    navigate('/');
  };

  return (
    <div className="max-w-md mx-auto px-4 py-32 text-center">
      <h1 className="text-5xl font-extrabold text-stone-900 mb-8">স্বাগতম</h1>
      <form onSubmit={handleLogin} className="space-y-6 text-left font-bold">
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-widest text-stone-400">ইমেইল ঠিকানা</label>
          <input 
            type="email" 
            required 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-4 bg-stone-50 border border-stone-200 rounded-2xl outline-none focus:ring-2 focus:ring-emerald-500 transition-all en-font font-medium" 
          />
        </div>
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-widest text-stone-400">পাসওয়ার্ড</label>
          <input type="password" required className="w-full p-4 bg-stone-50 border border-stone-200 rounded-2xl outline-none focus:ring-2 focus:ring-emerald-500 transition-all font-medium" />
        </div>
        <button className="w-full py-5 bg-emerald-600 text-white rounded-2xl font-bold text-xl hover:bg-emerald-700 transition-all active:scale-95 shadow-lg shadow-emerald-600/20">
          লগইন
        </button>
        <p className="text-center text-sm text-stone-500 font-bold mt-4">
          অ্যাডমিন ইমেইল: <span className="text-stone-900 en-font">admin@tawfiqia.com</span>
        </p>
      </form>
    </div>
  );
};

const AdminPage: React.FC = () => {
  const { isAdmin } = useAuth();
  const [products, setProducts] = useState(MOCK_PRODUCTS);

  if (!isAdmin) return <div className="py-40 text-center text-2xl font-bold">অ্যাক্সেস অনুমোদিত নয়</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-20 font-bold">
      <div className="flex justify-between items-center mb-12">
        <h1 className="text-5xl font-extrabold text-stone-900">ইনভেন্টরি ম্যানেজার</h1>
        <button className="px-8 py-4 bg-emerald-600 text-white rounded-xl font-bold flex items-center shadow-lg shadow-emerald-600/20 active:scale-95 transition-all">
          <Plus className="w-5 h-5 mr-2" /> পণ্য যোগ করুন
        </button>
      </div>

      <div className="bg-white rounded-[2rem] shadow-sm border border-stone-200 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-stone-50 border-b border-stone-200">
            <tr>
              <th className="px-8 py-6 text-xs font-bold uppercase tracking-widest text-stone-400">পণ্য</th>
              <th className="px-8 py-6 text-xs font-bold uppercase tracking-widest text-stone-400">ক্যাটাগরি</th>
              <th className="px-8 py-6 text-xs font-bold uppercase tracking-widest text-stone-400">মূল্য</th>
              <th className="px-8 py-6 text-xs font-bold uppercase tracking-widest text-stone-400">স্টক</th>
              <th className="px-8 py-6 text-xs font-bold uppercase tracking-widest text-stone-400 text-right">অ্যাকশন</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {products.map((p) => (
              <tr key={p.id} className="hover:bg-stone-50 transition-colors group">
                <td className="px-8 py-6">
                  <div className="flex items-center">
                    <img src={p.image} className="w-14 h-14 rounded-xl object-cover mr-4 shadow-sm border border-stone-100" />
                    <span className="font-extrabold text-stone-900 text-lg">{p.name}</span>
                  </div>
                </td>
                <td className="px-8 py-6 text-base text-stone-500 font-semibold">{p.category}</td>
                <td className="px-8 py-6 font-bold text-emerald-700 text-xl en-font">৳{p.price}</td>
                <td className="px-8 py-6">
                  <span className={`px-4 py-1.5 rounded-full text-xs font-bold en-font ${p.stock < 15 ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'}`}>
                    {p.stock} units
                  </span>
                </td>
                <td className="px-8 py-6 text-right">
                  <button className="text-stone-300 hover:text-red-500 transition-colors p-2 rounded-full hover:bg-red-50">
                    <Trash2 className="w-6 h-6" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// --- App Component ---

const App: React.FC = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [user, setUser] = useState<UserType | null>(null);

  const addToCart = (product: Product, variation?: ProductVariation) => {
    setCart(prev => {
      // Use unique key for product + variation
      const cartItemId = `${product.id}-${variation?.label || 'default'}`;
      const existing = prev.find(item => `${item.id}-${item.selectedVariation?.label || 'default'}` === cartItemId);
      
      if (existing) {
        return prev.map(item => `${item.id}-${item.selectedVariation?.label || 'default'}` === cartItemId 
          ? { ...item, quantity: item.quantity + 1 } 
          : item);
      }
      return [...prev, { ...product, quantity: 1, selectedVariation: variation }];
    });
  };

  const removeFromCart = (cartItemId: string) => {
    setCart(prev => prev.filter(item => `${item.id}-${item.selectedVariation?.label || 'default'}` !== cartItemId));
  };

  const updateQuantity = (cartItemId: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (`${item.id}-${item.selectedVariation?.label || 'default'}` === cartItemId) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const clearCart = () => setCart([]);

  const total = cart.reduce((sum, item) => {
    const price = item.selectedVariation ? item.selectedVariation.price : item.price;
    return sum + (price * item.quantity);
  }, 0);

  const login = (email: string) => {
    const isAdmin = email === 'admin@tawfiqia.com';
    setUser({
      id: '1',
      name: isAdmin ? 'Admin User' : 'সম্মানিত ক্রেতা',
      email,
      role: isAdmin ? 'admin' : 'user'
    });
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout, isAdmin: user?.role === 'admin' }}>
      <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart, total }}>
        <Router>
          <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-grow">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/shop" element={<ShopPage />} />
                <Route path="/product/:id" element={<ProductDetailPage />} />
                <Route path="/cart" element={<CartPage />} />
                <Route path="/checkout" element={<CheckoutPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/admin" element={<AdminPage />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </Router>
      </CartContext.Provider>
    </AuthContext.Provider>
  );
};

export default App;
