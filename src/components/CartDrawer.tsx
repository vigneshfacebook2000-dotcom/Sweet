import React, { useState } from 'react';
import { CartItem, CustomerInfo, Order } from '../types';
import { ShoppingBag, Trash2, Calendar, Clock, Sparkles, Heart, CreditCard, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CartDrawerProps {
  cart: CartItem[];
  onUpdateQuantity: (id: string, q: number) => void;
  onRemoveItem: (id: string) => void;
  onCheckoutComplete: (order: Order) => void;
  onClose: () => void;
}

export default function CartDrawer({
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onCheckoutComplete,
  onClose,
}: CartDrawerProps) {
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'checkout' | 'processing'>('cart');
  
  // Checkout form fields oriented towards Indian festivals
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  
  const [festiveOccasion, setFestiveOccasion] = useState('Diwali Augment');
  const [deliveryDate, setDeliveryDate] = useState('2026-11-04'); // Auspicious Diwali 2026 eve placeholder
  const [timeSlot, setTimeSlot] = useState('Sunset Feast Celebrations (5 PM - 9 PM)');
  const [giftRibbon, setGiftRibbon] = useState('Saffron Silk Ribbon');
  const [includeWaxSeal, setIncludeWaxSeal] = useState(true);

  // Cart financial summaries
  const getSubtotal = () => {
    return cart.reduce((acc, item) => {
      if (item.isCustomBox && item.customBoxDetails) {
        return acc + item.customBoxDetails.price * item.quantity;
      }
      if (item.product) {
        return acc + item.product.price * item.quantity;
      }
      return acc;
    }, 0);
  };

  const subtotal = getSubtotal();
  const packagingFee = cart.some(item => item.isCustomBox) ? 2.50 : 0;
  const deliveryFee = subtotal > 0 ? 4.99 : 0;
  const total = subtotal + packagingFee + deliveryFee;

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    setCheckoutStep('processing');

    const customerDetails: CustomerInfo = {
      name: name || 'Auspicious Guest',
      email: email || 'sweet-enthusiast@outlook.com',
      phone: phone || '+91 98765 43210',
      address: address || '108 Auspicious Lane, Sanskriti Enclave, Bengaluru',
      deliveryDate: deliveryDate,
      deliveryTimeSlot: timeSlot,
      giftRibbon: giftRibbon + (includeWaxSeal ? ' with Royal Gold Wax Seal' : ''),
      paymentMethod: 'Prepaid Auspicious Gilded Card',
    };

    // Simulate cooking/packing timing loader
    setTimeout(() => {
      const compiledOrder: Order = {
        id: `SWEET-${Math.floor(100000 + Math.random() * 900000)}`,
        items: [...cart],
        customerInfo: customerDetails,
        subtotal: parseFloat(subtotal.toFixed(2)),
        packagingFee: parseFloat(packagingFee.toFixed(2)),
        deliveryFee: parseFloat(deliveryFee.toFixed(2)),
        total: parseFloat(total.toFixed(2)),
        status: 'ordered',
        orderDate: new Date().toLocaleDateString('en-IN', { dateStyle: 'full' }),
      };
      
      onCheckoutComplete(compiledOrder);
    }, 2800);
  };

  return (
    <div className="fixed inset-y-0 right-0 w-full max-w-md bg-white shadow-2xl z-50 border-l border-pink-100 flex flex-col justify-between">
      
      {/* HEADER SECTION */}
      <div className="p-5 border-b border-pink-50 flex items-center justify-between bg-pink-50/50">
        <div className="flex items-center gap-2.5">
          <div className="p-2.5 bg-pink-100 text-pink-600 rounded-full">
            <ShoppingBag className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-base font-black text-pink-600 leading-tight">
              Your Sweets Shopping Plate
            </h3>
            <span className="text-[10px] text-pink-400 uppercase tracking-widest block font-bold">
              {cart.reduce((s, c) => s + c.quantity, 0)} Items Curated
            </span>
          </div>
        </div>
        <button
          onClick={onClose}
          className="text-pink-600 hover:text-pink-700 text-xs font-bold px-3 py-1 bg-pink-50 hover:bg-pink-100 rounded-full border border-pink-100/55 cursor-pointer transition-colors"
        >
          ✕ Close
        </button>
      </div>

      {/* BODY CONTENT AREA */}
      <div className="flex-grow overflow-y-auto p-5 space-y-6">
        
        {/* STEP 1: GENERAL CART VIEW */}
        {checkoutStep === 'cart' && (
          <div className="space-y-4">
            {cart.length === 0 ? (
              <div className="text-center py-16 space-y-4">
                <div className="w-16 h-16 bg-pink-50 border border-dashed border-pink-300 rounded-full flex items-center justify-center mx-auto text-pink-400 text-lg font-bold">
                  ∅
                </div>
                <div>
                  <h4 className="text-sm font-bold text-stone-800">Your shop plate sits empty.</h4>
                  <p className="text-[11px] text-stone-500 max-w-xs mx-auto leading-relaxed mt-1">
                    Spoon handcrafted Kaju Katli, cashew crunch barks, or spin high cotton clouds to begin.
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {cart.map((item) => (
                  <div
                    key={item.id}
                    className="p-3.5 rounded-2xl border border-pink-50 bg-[#FFF9FB]/50 flex gap-3 items-start justify-between"
                  >
                    <div className="flex gap-3 items-start">
                      {/* Thumbnail photo */}
                      <div className="w-12 h-12 rounded-xl bg-stone-100 overflow-hidden shrink-0 border border-stone-200/50">
                        <img
                          src={item.isCustomBox ? '/src/assets/images/festive_sweets_box_1781864634761.jpg' : item.product?.image}
                          alt="product preview"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <div className="space-y-1">
                        <h4 className="text-xs font-bold text-stone-900 leading-tight">
                          {item.isCustomBox ? `Custom Sweets Box (${item.customBoxDetails?.recipientName})` : item.product?.name}
                        </h4>
                        
                        {/* Custom wrap and card details */}
                        {item.isCustomBox && item.customBoxDetails && (
                          <div className="text-[10px] text-stone-500 space-y-0.5 max-w-[15rem]">
                            <p className="font-bold text-pink-600">Wrapping: {item.customBoxDetails.boxStyleId.replace('_', ' ').toUpperCase()}</p>
                            <p className="font-semibold text-pink-500">Ribbon: {item.customBoxDetails.giftRibbon}</p>
                            <p className="italic truncate">Note: "{item.customBoxDetails.greetingMessage}"</p>
                          </div>
                        )}

                        {/* Standard product customization labels */}
                        {!item.isCustomBox && (
                          <div className="text-[10px] text-stone-500 space-y-0.5">
                            <p>Portion Size: <span className="font-bold text-stone-800">{item.selectedWeight || 'Standard'}</span></p>
                            {item.selectedOptions && item.selectedOptions.length > 0 && (
                              <p className="text-pink-600 font-semibold">Flavors: {item.selectedOptions.join(', ')}</p>
                            )}
                          </div>
                        )}

                        <div className="pt-1.5 flex items-center gap-2">
                          <span className="font-mono text-xs font-bold text-stone-900">
                            ${(item.isCustomBox ? (item.customBoxDetails?.price || 0) : (item.product?.price || 0)).toFixed(2)} each
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col items-end justify-between h-full min-h-[3.5rem]">
                      <button
                        onClick={() => onRemoveItem(item.id)}
                        className="p-1.5 text-stone-400 hover:text-pink-600 hover:bg-pink-50 rounded-full transition-all cursor-pointer"
                        title="Discard product"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>

                      {/* Quantity adjustments */}
                      <div className="flex items-center bg-white rounded-full border border-pink-100 p-0.5 scale-90 origin-bottom-right">
                        <button
                          onClick={() => onUpdateQuantity(item.id, Math.max(1, item.quantity - 1))}
                          className="w-5 h-5 flex items-center justify-center text-pink-500 hover:bg-pink-50 rounded-full font-bold text-xs"
                        >
                          －
                        </button>
                        <span className="w-5 text-center font-mono text-xs font-bold text-stone-800">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                          className="w-5 h-5 flex items-center justify-center text-pink-500 hover:bg-pink-50 rounded-full font-bold text-xs"
                        >
                          ＋
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* STEP 2: SHIPPING SCHEDULER CHECKOUT FORM */}
        {checkoutStep === 'checkout' && (
          <form onSubmit={handlePlaceOrder} className="space-y-4">
            
            <div className="bg-pink-50 border border-pink-100 p-4 rounded-2xl flex justify-between items-center text-xs text-pink-700 font-semibold">
              <span className="block">Festive Fast Courier Delivery Checked</span>
              <span className="font-mono font-black">$4.99 Flat</span>
            </div>

            <div className="space-y-3.5">
              <h4 className="text-[10px] uppercase font-black text-pink-500 tracking-widest border-b border-pink-50 pb-1">
                Recipient Contact Info
              </h4>
              
              <div>
                <label className="block text-[11px] font-bold text-stone-700 uppercase mb-1">Full Delivery Name</label>
                <input
                  required
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Vignesh & Family"
                  className="w-full text-xs border border-pink-100 rounded-full px-4 py-2.5 bg-stone-50 text-stone-800 focus:ring-2 focus:ring-pink-200 focus:border-pink-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] font-bold text-stone-700 uppercase mb-1">Phone Number</label>
                  <input
                    required
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full text-xs border border-pink-100 rounded-full px-4 py-2.5 bg-stone-50 text-stone-800 focus:ring-2 focus:ring-pink-200 focus:border-pink-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-stone-700 uppercase mb-1">Email Address</label>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="sweet-lover@email.com"
                    className="w-full text-xs border border-pink-100 rounded-full px-4 py-2.5 bg-stone-50 text-stone-800 focus:ring-2 focus:ring-pink-200 focus:border-pink-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-stone-700 uppercase mb-1">Auspicious Shipping Address</label>
                <textarea
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Door No, Sanskriti Garden Apartment Block B, Sector 4, Bangalore"
                  className="w-full text-xs border border-pink-100 rounded-2xl px-4 py-3 bg-stone-50 text-stone-700 h-16 resize-none focus:ring-2 focus:ring-pink-200 focus:border-pink-500 focus:outline-none"
                />
              </div>

              <h4 className="text-[10px] uppercase font-black text-pink-500 tracking-widest border-b border-pink-50 pb-1 pt-2">
                Auspicious Delivery Scheduler
              </h4>

              <div>
                <label className="block text-[11px] font-bold text-stone-700 uppercase mb-1">Celebration Occasion</label>
                <select
                  value={festiveOccasion}
                  onChange={(e) => setFestiveOccasion(e.target.value)}
                  className="w-full text-xs border border-pink-100 rounded-full px-4 py-2.5 bg-stone-50 text-stone-800 focus:ring-2 focus:ring-pink-200 focus:border-pink-500 focus:outline-none cursor-pointer"
                >
                  <option value="Diwali Augment">Deepavali Festival of Lights 🪔</option>
                  <option value="Ganesh Chaturthi Special">Ganesh Chaturthi Modak Feast 🌸</option>
                  <option value="Raksha Bandhan Pledge">Raksha Bandhan Sister Blessing 🎗️</option>
                  <option value="Vivah / Wedding Shubh">Shubh Vivah Confection Box 🔔</option>
                  <option value="Auspicious Birthday">Milestone Birthday / Anniversary 🎉</option>
                  <option value="Pure Nostalgia Cravings">Classic Nostalgia Treat 🍭</option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-stone-700 uppercase mb-1 flex items-center gap-1">
                    <Calendar className="h-3 w-3 text-pink-500" />
                    Preferred Date
                  </label>
                  <input
                    required
                    type="date"
                    value={deliveryDate}
                    onChange={(e) => setDeliveryDate(e.target.value)}
                    className="w-full text-xs border border-pink-100 rounded-full px-4 py-2.5 bg-stone-50 text-stone-800 focus:ring-2 focus:ring-pink-200 focus:border-pink-500 focus:outline-none cursor-pointer"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-stone-700 uppercase mb-1 flex items-center gap-1">
                    <Clock className="h-3 w-3 text-pink-500" />
                    Puja Auspicious Slot
                  </label>
                  <select
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    className="w-full text-xs border border-pink-100 rounded-full px-4 py-2.5 bg-stone-50 text-stone-800 focus:ring-2 focus:ring-pink-200 focus:border-pink-500 focus:outline-none cursor-pointer"
                  >
                    <option value="Dawn auspicious hours (6 AM - 10 AM)">Dawn Auspicious (6 AM - 10 AM)</option>
                    <option value="Afternoon Satyanarayan Puja (12 PM - 4 PM)">Satyanarayan Puja (12 PM - 4 PM)</option>
                    <option value="Sunset Feast Celebrations (5 PM - 9 PM)">Sunset Feast (5 PM - 9 PM)</option>
                    <option value="Late-Night Nostalgia Spun (10 PM - Mid)">Late-Night Spun (10 PM - Midnight)</option>
                  </select>
                </div>
              </div>

              <div className="pt-2 border-t border-pink-50 flex items-center gap-3">
                <input
                  type="checkbox"
                  id="wax-seal"
                  checked={includeWaxSeal}
                  onChange={(e) => setIncludeWaxSeal(e.target.checked)}
                  className="w-4 h-4 text-pink-500 border-pink-100 rounded focus:ring-pink-500 cursor-pointer"
                />
                <label htmlFor="wax-seal" className="text-xs text-stone-750 font-bold select-none cursor-pointer">
                  Hot Gilded Gold Wax Seal? <span className="text-pink-600 font-bold">(COMPLIMENTARY)</span>
                </label>
              </div>

            </div>

            {/* Back to cart trigger */}
            <button
              type="button"
              onClick={() => setCheckoutStep('cart')}
              className="text-[10px] font-black uppercase tracking-widest text-pink-500 hover:text-pink-600 border-b border-dashed border-pink-400 pb-0.5 cursor-pointer"
            >
              ← Back to modify shopping plate items
            </button>
          </form>
        )}

        {/* STEP 3: CONFECTION COOKING / PROCESSING SCREEN */}
        {checkoutStep === 'processing' && (
          <div className="flex flex-col items-center justify-center py-20 text-center space-y-6">
            
            {/* Spinning decorative Indian Thali loader */}
            <div className="relative w-24 h-24 flex items-center justify-center">
              {/* Outer mandala rings spinning */}
              <div className="absolute inset-0 rounded-full border-4 border-dashed border-amber-305 border-amber-500 animate-spin"></div>
              {/* Inner glowing Ghee aura */}
              <div className="absolute inset-3 rounded-full bg-linear-to-tr from-orange-400 to-amber-200 opacity-20 filter blur-md"></div>
              <Sparkles className="h-10 w-10 text-amber-652 text-amber-500 animate-pulse" />
            </div>

            <div className="space-y-2 max-w-xs">
              <h4 className="font-serif text-base font-extrabold text-stone-900 animate-pulse">
                Melting Saffron Sugar Syrup...
              </h4>
              <p className="text-xs text-stone-500 leading-relaxed">
                We are processing your selection in our Shahi Confectionery records. Gilded ribbons are being pulled from the loom. Please hold tight.
              </p>
              <div className="w-full bg-stone-100 h-1.5 rounded-full overflow-hidden mt-2">
                <div className="bg-amber-600 h-full rounded-full animate-loader"></div>
              </div>
            </div>
          </div>
        )}

      </div>

      {/* FOOTER TOTAL BILL & CALL-TO-ACTIONS */}
      {checkoutStep !== 'processing' && (
        <div className="p-5 border-t border-stone-100 bg-stone-50 space-y-4">
          
          <div className="space-y-2 text-xs">
            <div className="flex justify-between text-stone-600 font-medium">
              <span>Sweets Portion Cost:</span>
              <span className="font-mono font-bold">${subtotal.toFixed(2)}</span>
            </div>
            {packagingFee > 0 && (
              <div className="flex justify-between text-stone-600 font-medium">
                <span>Luxury Partition Tray:</span>
                <span className="font-mono font-bold">${packagingFee.toFixed(2)}</span>
              </div>
            )}
            {deliveryFee > 0 && (
              <div className="flex justify-between text-stone-600 font-medium">
                <span>Festive fast delivery:</span>
                <span className="font-mono font-bold">${deliveryFee.toFixed(2)}</span>
              </div>
            )}
            
            <div className="border-t border-stone-200 pt-3 flex justify-between text-sm text-stone-900 font-extrabold uppercase">
              <span>Gross Platter sum:</span>
              <span className="font-mono text-base text-amber-900 font-black">${total.toFixed(2)}</span>
            </div>
          </div>

          {/* Action triggers */}
          {checkoutStep === 'cart' ? (
            <button
              onClick={() => setCheckoutStep('checkout')}
              disabled={cart.length === 0}
              className={`w-full py-3.5 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 shadow-lg transition-all cursor-pointer uppercase tracking-wider ${
                cart.length > 0
                  ? 'bg-amber-900 hover:bg-amber-950 text-white shadow-amber-950/15 group'
                  : 'bg-stone-300 text-stone-500 cursor-not-allowed'
              }`}
            >
              Verify Auspicious Order details
              <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          ) : (
            <button
              onClick={handlePlaceOrder}
              type="submit"
              disabled={cart.length === 0}
              className="w-full py-3.5 bg-amber-600 hover:bg-amber-700 text-white font-bold text-sm rounded-xl shadow-lg shadow-amber-600/10 flex items-center justify-center gap-2 cursor-pointer uppercase tracking-wider"
            >
              <CreditCard className="h-4 w-4" />
              Pay & Enroute Sweets
            </button>
          )}

          <div className="flex items-center justify-center gap-1 text-[10px] text-stone-400 font-medium select-none">
            <Heart className="h-3 w-3 text-rose-500 fill-rose-500" />
            Auspicious checkout secured via SSL Gold Encryption.
          </div>
        </div>
      )}

    </div>
  );
}
