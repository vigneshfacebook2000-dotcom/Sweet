import { useState, useEffect } from 'react';
import SweetsCatalog from './components/SweetsCatalog';
import FestiveBoxCustomizer from './components/FestiveBoxCustomizer';
import FlossMixLab from './components/FlossMixLab';
import CartDrawer from './components/CartDrawer';
import OrderTracker from './components/OrderTracker';
import { CartItem, Order } from './types';
import { ShoppingBag, Sparkles, Gift, Wind, Heart, Star, Check, Compass } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'shop' | 'custom-box' | 'floss-lab' | 'tracker'>('shop');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [placedOrder, setPlacedOrder] = useState<Order | null>(null);
  
  const [showCart, setShowCart] = useState(false);
  const [showWelcomeHeader, setShowWelcomeHeader] = useState(true);

  // Read cart from local storage on load
  useEffect(() => {
    const savedCart = localStorage.getItem('mithai_cart');
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (e) {
        console.error('Error loading cart', e);
      }
    }
    
    const savedOrder = localStorage.getItem('mithai_active_order');
    if (savedOrder) {
      try {
        const orderInfo = JSON.parse(savedOrder);
        setPlacedOrder(orderInfo);
        setActiveTab('tracker');
      } catch (e) {
        console.error('Error loading active order', e);
      }
    }
  }, []);

  // Sync cart to local storage
  const saveCart = (updatedCart: CartItem[]) => {
    setCart(updatedCart);
    localStorage.setItem('mithai_cart', JSON.stringify(updatedCart));
  };

  const handleAddToCart = (newItem: Omit<CartItem, 'id'>) => {
    // Generate a unique key for the cart line item based on content parameters
    let uniqueId = '';
    if (newItem.isCustomBox && newItem.customBoxDetails) {
      uniqueId = newItem.customBoxDetails.id;
    } else if (newItem.product) {
      uniqueId = `${newItem.product.id}-${newItem.selectedWeight || 'std'}-${(newItem.selectedOptions || []).join('-')}`;
    }

    const existingIndex = cart.findIndex((i) => i.id === uniqueId);
    if (existingIndex !== -1) {
      const updated = [...cart];
      updated[existingIndex].quantity += newItem.quantity;
      saveCart(updated);
    } else {
      saveCart([...cart, { ...newItem, id: uniqueId }]);
    }
  };

  const handleUpdateQuantity = (id: string, quantity: number) => {
    const updated = cart.map((item) => (item.id === id ? { ...item, quantity } : item));
    saveCart(updated);
  };

  const handleRemoveItem = (id: string) => {
    const updated = cart.filter((item) => item.id !== id);
    saveCart(updated);
  };

  const handleCheckoutComplete = (newOrder: Order) => {
    setPlacedOrder(newOrder);
    localStorage.setItem('mithai_active_order', JSON.stringify(newOrder));
    
    // Clear cart upon order placement
    saveCart([]);
    setShowCart(false);
    setActiveTab('tracker');
  };

  const handleResetOrder = () => {
    setPlacedOrder(null);
    localStorage.removeItem('mithai_active_order');
    setActiveTab('shop');
  };

  const cartItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="bg-[#FFF9FB] text-stone-850 min-h-screen font-sans antialiased selection:bg-pink-100 selection:text-pink-900 border-t-8 border-pink-500">
      
      {/* GLOBAL HEADER/NAVIGATION BAR */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Logo Name */}
          <button 
            onClick={() => { if (activeTab !== 'tracker') setActiveTab('shop'); }}
            className="flex items-center gap-3 group cursor-pointer text-left"
          >
            <div className="relative w-10 h-10 bg-pink-500 text-white rounded-full flex items-center justify-center font-bold text-xl shadow-lg shadow-pink-200 group-hover:scale-105 transition-transform">
              S
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-orange-500 rounded-full animate-ping"></span>
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-black tracking-tight text-pink-600 leading-none">
                SWEET TRADITIONS
              </h1>
              <span className="text-[10px] uppercase tracking-widest text-[#F97316] font-black block mt-0.5">
                Shahi Mithai, Chikki & Cotton Candy
              </span>
            </div>
          </button>

          {/* Nav Links for Shop/Lab tabs */}
          {activeTab !== 'tracker' && (
            <nav className="hidden md:flex items-center gap-1 bg-pink-50/50 p-1 rounded-full border border-pink-100/50 text-xs">
              <button
                onClick={() => setActiveTab('shop')}
                className={`px-5 py-2 rounded-full font-bold cursor-pointer transition-colors ${
                  activeTab === 'shop' ? 'bg-white text-pink-600 shadow-sm' : 'text-gray-600 hover:text-pink-550 hover:text-pink-500'
                }`}
              >
                Gourmet Catalog
              </button>
              <button
                onClick={() => setActiveTab('custom-box')}
                className={`px-5 py-2 rounded-full font-bold cursor-pointer transition-colors flex items-center gap-1.5 ${
                  activeTab === 'custom-box' ? 'bg-white text-pink-600 shadow-sm' : 'text-gray-600 hover:text-pink-500'
                }`}
              >
                <Gift className="h-3.5 w-3.5 text-pink-500" />
                Custom Gift Box Studio
              </button>
              <button
                onClick={() => setActiveTab('floss-lab')}
                className={`px-5 py-2 rounded-full font-bold cursor-pointer transition-colors flex items-center gap-1.5 ${
                  activeTab === 'floss-lab' ? 'bg-white text-pink-600 shadow-sm' : 'text-gray-600 hover:text-pink-500'
                }`}
              >
                <Wind className="h-3.5 w-3.5 text-orange-500" />
                Cotton Candy Mix Lab
              </button>
            </nav>
          )}

          {/* Action buttons (Cart / Active Tracker shortcut) */}
          <div className="flex items-center gap-2">
            
            {placedOrder && activeTab !== 'tracker' && (
              <button
                onClick={() => setActiveTab('tracker')}
                className="px-3.5 py-2 bg-pink-50 hover:bg-pink-100 text-pink-905 hover:text-pink-951 text-pink-700 border border-pink-105 text-xs font-bold rounded-full transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <Compass className="h-4 w-4 text-pink-500 animate-spin-slow" />
                <span>Track Active Order</span>
              </button>
            )}

            {activeTab !== 'tracker' && (
              <button
                onClick={() => setShowCart(true)}
                className="px-6 py-2.5 bg-pink-500 hover:bg-pink-600 text-white rounded-full font-bold text-xs sm:text-sm flex items-center gap-2 shadow-lg shadow-pink-200 transition-all hover:scale-103 cursor-pointer"
              >
                <ShoppingBag className="h-4 w-4" />
                <span className="hidden sm:inline">Shopping Plate</span>
                {cartItemsCount > 0 && (
                  <span className="bg-orange-505 bg-orange-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full border-2 border-white animate-bounce">
                    {cartItemsCount}
                  </span>
                )}
              </button>
            )}
          </div>
        </div>
      </header>

      {/* MOBILE LOWER TABS (Only visible on narrow viewports for fluid navigations) */}
      {activeTab !== 'tracker' && (
        <div className="md:hidden fixed bottom-0 inset-x-0 bg-white border-t border-pink-100 z-40 px-6 py-2.5 flex justify-between text-center text-xs shadow-lg">
          <button
            onClick={() => setActiveTab('shop')}
            className={`flex flex-col items-center gap-1 cursor-pointer ${
              activeTab === 'shop' ? 'text-pink-500 font-bold' : 'text-gray-400'
            }`}
          >
            <span>🍬</span>
            <span className="text-[9px] uppercase tracking-wide">Catalog</span>
          </button>
          
          <button
            onClick={() => setActiveTab('custom-box')}
            className={`flex flex-col items-center gap-1 cursor-pointer ${
              activeTab === 'custom-box' ? 'text-pink-500 font-bold' : 'text-gray-400'
            }`}
          >
            <Gift className={`h-4 w-4 ${activeTab === 'custom-box' ? 'text-pink-550' : 'text-gray-400'}`} />
            <span className="text-[9px] uppercase tracking-wide">Box Builder</span>
          </button>

          <button
            onClick={() => setActiveTab('floss-lab')}
            className={`flex flex-col items-center gap-1 cursor-pointer ${
              activeTab === 'floss-lab' ? 'text-pink-500 font-bold' : 'text-gray-400'
            }`}
          >
            <Wind className={`h-4 w-4 ${activeTab === 'floss-lab' ? 'text-orange-500' : 'text-gray-400'}`} />
            <span className="text-[9px] uppercase tracking-wide">Cotton Candy</span>
          </button>
        </div>
      )}

      {/* PROMOTIONAL HERO BANNER BLOCK (Only on Shop Tab) */}
      {activeTab === 'shop' && showWelcomeHeader && (
        <section className="bg-transparent pt-10 pb-4 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          
          <div className="bg-gradient-to-r from-pink-400 to-orange-400 rounded-[40px] flex flex-col lg:flex-row items-center overflow-hidden shadow-2xl shadow-pink-100 relative p-8 sm:p-12 gap-8">
            
            {/* Background patterns */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>

            {/* Call to action typography */}
            <div className="w-full lg:w-7/12 text-white space-y-5 text-center lg:text-left z-10">
              
              <div className="inline-block bg-white/20 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest shadow-2xs">
                Diwali & Festive Special Collection
              </div>

              <h2 className="text-4xl sm:text-5xl lg:text-6xl text-white font-black tracking-tight leading-tight">
                Artisanal Sweets, Hand-Crafted Joy.
              </h2>

              <p className="text-pink-50 text-sm sm:text-base leading-relaxed">
                Traditional Indian flavors meet modern festive packaging. Savor pure country ghee Mithai, custom-knotted Saffron Chikki barks, and whimsical organic Cotton Candy clouds. Build your royal gift-wrap tray today.
              </p>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-2">
                <button
                  onClick={() => setActiveTab('custom-box')}
                  className="px-6 py-3 bg-white text-pink-600 hover:text-pink-700 font-bold rounded-full text-xs sm:text-sm shadow-lg shadow-pink-600/10 flex items-center gap-2 cursor-pointer transition-transform hover:scale-103"
                >
                  <Gift className="h-4 w-4 text-pink-500" />
                  Curate Royal Gift Custom Tray
                </button>
                <button
                  onClick={() => setActiveTab('floss-lab')}
                  className="px-6 py-3 bg-pink-500 hover:bg-pink-600 text-white font-bold rounded-full text-xs sm:text-sm border border-white/20 flex items-center gap-2 cursor-pointer transition-transform hover:scale-103"
                >
                  <Wind className="h-4 w-4 text-yellow-305 text-yellow-300 animate-pulse" />
                  Spin Cotton Candy flavors
                </button>
              </div>

              {/* Highlighting ingredients quality markers */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-4 text-xs text-pink-100 font-medium whitespace-nowrap">
                <span className="flex items-center gap-1.5"><Check className="h-4 w-4 text-white shrink-0" /> Pure Cow A2 Ghee</span>
                <span className="flex items-center gap-1.5"><Check className="h-4 w-4 text-white shrink-0" /> Organic Palm Jaggery</span>
                <span className="flex items-center gap-1.5"><Check className="h-4 w-4 text-white shrink-0" /> Original Red Saffron</span>
              </div>
            </div>

            {/* Right container: Dynamic Platter & 99% Brand Badge combo */}
            <div className="w-full lg:w-5/12 flex items-center justify-center gap-4 relative">
              
              <div className="absolute inset-0 bg-radial from-white/20 to-transparent filter blur-2xl animate-pulse"></div>

              <div className="flex flex-col sm:flex-row items-center gap-6 relative z-10">
                {/* Micro thumbnail platter */}
                <div className="hidden sm:block p-2 bg-white/25 border border-white/30 rounded-3xl shadow-xl max-w-[180px] overflow-hidden transform -rotate-3 hover:rotate-0 duration-300">
                  <img
                    src="/src/assets/images/mithai_plate_1781864652328.jpg"
                    alt="Authentic traditional sweet platter"
                    referrerPolicy="no-referrer"
                    className="w-full aspect-square object-cover rounded-2xl"
                  />
                </div>

                {/* Concentric circle from Vibrant Palette theme */}
                <div className="w-52 h-52 bg-white/30 rounded-full border-8 border-white/20 flex items-center justify-center transform rotate-3 hover:rotate-0 duration-300 scale-102">
                  <div className="w-38 h-38 bg-white rounded-full shadow-inner flex flex-col items-center justify-center text-center p-3">
                    <span className="text-pink-600 font-black text-4xl leading-none">99%</span>
                    <span className="text-pink-400 text-[10px] font-black uppercase tracking-wider block mt-1">Authentic Flavors</span>
                    <span className="text-[9px] text-gray-500 mt-1 font-semibold leading-tight">Melt-In-Your-Mouth</span>
                  </div>
                </div>
              </div>

            </div>

          </div>
          
          {/* Close greeting banner Close Button */}
          <button 
            onClick={() => setShowWelcomeHeader(false)}
            className="absolute top-2 right-4 sm:right-10 text-[10px] text-pink-400 hover:text-pink-600 font-bold border-b border-pink-200/50 pb-0.5 cursor-pointer"
          >
            Hide Banner ✕
          </button>
        </section>
      )}

      {/* CENTRAL RENDERED SPACE */}
      <main className="pb-24">
        {activeTab === 'shop' && (
          <SweetsCatalog 
            onAddToCart={handleAddToCart} 
            openCustomizer={() => setActiveTab('custom-box')} 
          />
        )}

        {activeTab === 'custom-box' && (
          <FestiveBoxCustomizer 
            onAddToCart={handleAddToCart} 
            onClose={() => setActiveTab('shop')} 
          />
        )}

        {activeTab === 'floss-lab' && (
          <FlossMixLab 
            onAddToCart={handleAddToCart} 
          />
        )}

        {activeTab === 'tracker' && placedOrder && (
          <OrderTracker 
            order={placedOrder} 
            onNewOrder={handleResetOrder} 
          />
        )}
      </main>

      {/* CULTURAL FOOTER SECTION */}
      <footer className="bg-yellow-400 text-stone-950 mt-auto font-sans">
        
        {/* Top vibrant promo banner from the design html spec */}
        <div className="border-b border-black/10 px-4 sm:px-10 py-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-wrap gap-6 sm:gap-10 items-center justify-center">
            
            <div className="flex items-center gap-2">
              <span className="bg-black text-yellow-400 rounded-full w-6 h-6 flex items-center justify-center text-[10px] font-bold">✓</span>
              <span className="text-xs sm:text-sm font-black uppercase tracking-wide">PREMIUM PACKAGING</span>
            </div>

            <div className="flex items-center gap-2">
              <span className="bg-black text-yellow-400 rounded-full w-6 h-6 flex items-center justify-center text-[10px] font-bold">✓</span>
              <span className="text-xs sm:text-sm font-black uppercase tracking-wide">WORLDWIDE SHIPPING</span>
            </div>

            <div className="flex items-center gap-2">
              <span className="bg-black text-yellow-400 rounded-full w-6 h-6 flex items-center justify-center text-[10px] font-bold">✓</span>
              <span className="text-xs sm:text-sm font-black uppercase tracking-wide">GIFT CARDS AVAILABLE</span>
            </div>
          </div>

          <div className="flex gap-6 items-center">
            <span className="text-xs sm:text-sm font-bold text-black/60">Follow us @sweettraditions</span>
            <div className="flex gap-2">
              <div className="w-8 h-8 rounded-lg bg-black/10 hover:bg-black/20 transition-colors flex items-center justify-center font-bold text-xs">f</div>
              <div className="w-8 h-8 rounded-lg bg-black/10 hover:bg-black/20 transition-colors flex items-center justify-center font-bold text-xs">i</div>
            </div>
          </div>
        </div>

        {/* Detailed cultural description adjusted to high-energy visual tone */}
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12 grid grid-cols-1 md:grid-cols-4 gap-8 border-t border-black/5">
          
          <div className="space-y-4">
            <h4 className="font-sans text-sm font-extrabold uppercase tracking-widest text-black flex items-center gap-2">
              <span>🪔</span> Shahi Sweets Record
            </h4>
            <p className="text-black/85 leading-relaxed text-[11px] font-medium">
              Centuries-old royal recipes compiled from the courts of historical Indian states. Handcrafted under rigid hygienic assessments by certified sweet karigars using 100% natural organic bases, real silver foil, and pure ghee. No chemical preservatives or additives.
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="font-sans text-sm font-extrabold uppercase tracking-widest text-black">Handcrafting Standards</h4>
            <ul className="space-y-2 text-black/85 text-[11px] font-medium">
              <li>• Pure Cow A2 Ghee baked base only.</li>
              <li>• Selected double-roasted Kovilpatti peanuts.</li>
              <li>• Pure toddy palm jaggery, zero refined chemical sugar.</li>
              <li>• Fresh extraction flower essences (Damascus rose water).</li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-sans text-sm font-extrabold uppercase tracking-widest text-[#111]">Festive Ensembles</h4>
            <ul className="space-y-2 text-black/85 text-[11px] font-medium">
              <li>• Compartmentalized custom-wrap trays.</li>
              <li>• Royal Crimson Velvet bow sealing.</li>
              <li>• Real gold foil wax stamps applied on custom letters.</li>
              <li>• Temperature regulated auspicious slot delivery.</li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-sans text-sm font-extrabold uppercase tracking-widest text-black">Authentic Taste</h4>
            <p className="text-black/85 leading-relaxed text-[11px] font-medium">
              Our sweet boutiques are physically located in Mysore, Bangalore, Jaipur, and Kovilpatti. Order online to receive Auspicious deliveries scheduled on the precise eve of Diwali, Eid, Rakhi, Holi or grand Vivah event folders.
            </p>
            <div className="flex items-center gap-1.5 text-[10px] text-pink-700 font-extrabold select-none pt-2">
              <Heart className="h-3.5 w-3.5 fill-pink-700" />
              Sustaining authentic heritage. Shubh Labh!
            </div>
          </div>

        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-8 pb-12 pt-6 border-t border-black/10 text-center text-black/60 text-[10px] font-bold flex flex-col sm:flex-row justify-between gap-4">
          <p>© 2026 Shahi Mithai, Chikki & Cotton Candy Boutique. All rights reserved on royal recipes.</p>
          <p className="flex items-center justify-center gap-3">
            <span>Terms of Purity</span>
            <span>Auspicity Guidelines</span>
            <span>Lic. No. 10820061900108</span>
          </p>
        </div>
      </footer>

      {/* SLIDE-OUT CART PORTAL DRAWER */}
      <AnimatePresence>
        {showCart && (
          <>
            {/* Backdrop cover overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowCart(false)}
              className="fixed inset-0 bg-black z-40 cursor-zoom-out"
            />
            
            {/* Real Sliding cart drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="fixed inset-y-0 right-0 z-50 w-full max-w-md"
            >
              <CartDrawer
                cart={cart}
                onUpdateQuantity={handleUpdateQuantity}
                onRemoveItem={handleRemoveItem}
                onCheckoutComplete={handleCheckoutComplete}
                onClose={() => setShowCart(false)}
              />
            </motion.div>
          </>
        )}
      </AnimatePresence>

    </div>
  );
}
