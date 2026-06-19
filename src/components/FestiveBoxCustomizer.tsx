import React, { useState } from 'react';
import { Product, CartItem, CustomBox, BoxStyle } from '../types';
import { PRODUCTS, BOX_STYLES } from '../data';
import { Sparkles, Trash2, ArrowRight, CircleAlert, Check, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface FestiveBoxCustomizerProps {
  onAddToCart: (item: Omit<CartItem, 'id'>) => void;
  onClose: () => void;
}

export default function FestiveBoxCustomizer({ onAddToCart, onClose }: FestiveBoxCustomizerProps) {
  const [selectedStyle, setSelectedStyle] = useState<BoxStyle>(BOX_STYLES[0]);
  
  // 4 slots inside our curated luxury sweets box
  const [slots, setSlots] = useState<(Product | null)[]>([null, null, null, null]);
  const [activeSlotIndex, setActiveSlotIndex] = useState<number>(0);
  
  const [recipientName, setRecipientName] = useState('');
  const [greetingMessage, setGreetingMessage] = useState('');
  const [giftRibbon, setGiftRibbon] = useState('Crimson Velvet');

  const presetGreetings = [
    'Wishing you and your family abundant joy and sweetness! Happy Diwali!',
    'Handcrafted with love to sweeten your auspicious celebrations. ENJOY!',
    'Heartfelt congratulations on your auspicious new beginnings. Shubh Vivah!',
    'To moments filled with laughter, nostalgia, and sweet tooth indulgences!',
  ];

  const handleSelectProductForSlot = (product: Product) => {
    const updatedSlots = [...slots];
    updatedSlots[activeSlotIndex] = product;
    setSlots(updatedSlots);
    
    // Auto advance to next slot if empty
    const nextEmptyIndex = updatedSlots.findIndex((s) => s === null);
    if (nextEmptyIndex !== -1) {
      setActiveSlotIndex(nextEmptyIndex);
    }
  };

  const clearSlot = (index: number, e: React.MouseEvent) => {
    e.stopPropagation();
    const updatedSlots = [...slots];
    updatedSlots[index] = null;
    setSlots(updatedSlots);
    setActiveSlotIndex(index);
  };

  // Pricing calculations
  const sweetsPrice = slots.reduce((acc, curr) => acc + (curr ? curr.price / 4 : 0), 0);
  const packagingFee = selectedStyle.extraCost;
  const unitPrice = parseFloat((15.0 + sweetsPrice + packagingFee).toFixed(2));

  const isBoxFull = slots.every(s => s !== null);

  const handleAddBoxToCart = () => {
    if (!isBoxFull) return;

    // Collate items inside
    const selectedItemsCountMap: { [key: string]: { product: Product; qty: number } } = {};
    slots.forEach((item) => {
      if (item) {
        if (selectedItemsCountMap[item.id]) {
          selectedItemsCountMap[item.id].qty += 1;
        } else {
          selectedItemsCountMap[item.id] = { product: item, qty: 1 };
        }
      }
    });

    const selectedItemsList = Object.values(selectedItemsCountMap).map((ent) => ({
      product: ent.product,
      quantity: ent.qty,
    }));

    const customBox: CustomBox = {
      id: `box-${Date.now()}`,
      boxStyleId: selectedStyle.id,
      selectedItems: selectedItemsList,
      greetingMessage: greetingMessage || 'An elegant selection of handcrafted traditional sweets.',
      recipientName: recipientName || 'Beloved Recipient',
      giftRibbon,
      price: unitPrice,
      totalItemsCount: slots.filter(Boolean).length,
    };

    onAddToCart({
      isCustomBox: true,
      customBoxDetails: customBox,
      quantity: 1,
    });

    onClose();
  };

  return (
    <div className="bg-[#FFF9FB] min-h-screen py-8 border-t border-pink-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Header toolbar */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-pink-100 pb-5 mb-8 gap-4">
          <div>
            <span className="text-[10px] font-bold tracking-widest text-pink-600 uppercase bg-pink-50 px-3 py-1 rounded-full inline-block mb-1">
              Festive Design Atelier
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-pink-600">
              The Luxury Festive Box Customizer
            </h2>
          </div>
          <button
            onClick={onClose}
            className="text-pink-600 hover:text-pink-700 text-xs font-bold px-5 py-2 bg-pink-50 hover:bg-pink-100 rounded-full border border-pink-100 transition-all cursor-pointer"
          >
            ← Exit to Storefront
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT: Box Design Layout & Customizer Preview (7 Cols) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Step 1: Wrap Style Selector */}
            <div className="bg-white p-5 sm:p-6 rounded-[32px] border border-pink-100/60 shadow-xs">
              <h3 className="text-xs font-bold text-stone-700 uppercase tracking-widest mb-3.5 flex items-center gap-1.5">
                <span className="w-5 h-5 rounded-full bg-pink-500 text-white flex items-center justify-center text-[10px] font-bold">1</span>
                Choose Premium Craft Wrapping Paper
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {BOX_STYLES.map((style) => (
                  <button
                    key={style.id}
                    onClick={() => setSelectedStyle(style)}
                    className={`p-3.5 rounded-2xl border text-left transition-all relative overflow-hidden cursor-pointer ${
                      selectedStyle.id === style.id
                        ? 'border-pink-500 ring-4 ring-pink-100 bg-pink-50/10'
                        : 'border-stone-200 hover:bg-stone-50'
                    }`}
                  >
                    <div className="font-bold text-xs text-stone-900 mb-1 flex items-center gap-1">
                      {style.name}
                      {selectedStyle.id === style.id && <Check className="h-3 w-3 text-pink-600" />}
                    </div>
                    <p className="text-[10px] text-stone-500 leading-normal line-clamp-2">
                       {style.description}
                    </p>
                    <div className="mt-2 text-xs font-mono font-bold text-pink-600">
                      +${style.extraCost}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Simulated sweet interior tray box! */}
            <div className="bg-white p-5 sm:p-6 rounded-[32px] border border-pink-100/60 shadow-xs">
              <h3 className="text-xs font-bold text-stone-700 uppercase tracking-widest mb-1.5 flex items-center gap-1.5">
                <span className="w-5 h-5 rounded-full bg-pink-500 text-white flex items-center justify-center text-[10px] font-bold">2</span>
                Fill Box Sweets Compartments
              </h3>
              <p className="text-stone-500 text-xs mb-5">
                This royal designer box contains 4 premium curated chambers. Select an empty partition slot to pack or replace with any delicacy on the list below.
              </p>

              {/* Graphical Box Mockup */}
              <div className={`p-6 sm:p-8 rounded-[32px] border-4 ${selectedStyle.colorClass} bg-linear-to-b ${selectedStyle.bgGradient} transition-all duration-500 relative shadow-xl`}>
                
                {/* Visual Ribbon Gilded wrapping on the behind */}
                <div className={`absolute left-0 right-0 top-1/2 -translate-y-1/2 h-8 pointer-events-none opacity-40`} 
                     style={{ backgroundColor: giftRibbon === 'Crimson Velvet' ? '#EC4899' : giftRibbon === 'Saffron Silk' ? '#F97316' : '#EF4444' }}></div>
                <div className={`absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-8 pointer-events-none opacity-40`} 
                     style={{ backgroundColor: giftRibbon === 'Crimson Velvet' ? '#EC4899' : giftRibbon === 'Saffron Silk' ? '#F97316' : '#EF4444' }}></div>

                {/* Main partition interior plate */}
                <div className="relative bg-black/5 p-4 rounded-2xl border border-pink-150 grid grid-cols-2 gap-4 max-w-md mx-auto aspect-square text-center">
                  
                  {slots.map((slot, index) => (
                    <button
                      key={index}
                      onClick={() => setActiveSlotIndex(index)}
                      className={`relative rounded-xl overflow-hidden border-2 flex flex-col items-center justify-center p-3 transition-all cursor-pointer ${
                        activeSlotIndex === index
                          ? 'border-pink-500 bg-pink-50/40 shadow-inner'
                          : 'border-dashed border-stone-300 bg-white/40 hover:bg-white/60'
                      }`}
                    >
                      {slot ? (
                        <div className="w-full h-full flex flex-col justify-between items-center text-center">
                          <div className="w-12 h-12 rounded-full overflow-hidden mb-1.5 border border-stone-200">
                            <img
                              src={slot.image}
                              alt={slot.name}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <span className="font-serif text-xs font-bold text-stone-900 line-clamp-2 max-w-full leading-tight">
                            {slot.name}
                          </span>
                          <span className="text-[9px] text-stone-500 mt-1 font-mono">${(slot.price / 4).toFixed(2)} portion</span>
                          
                          <button
                            onClick={(e) => clearSlot(index, e)}
                            className="absolute top-1 right-1 p-1 bg-stone-100 hover:bg-pink-600 text-stone-500 hover:text-white rounded-md transition-colors shadow-2xs"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center justify-center p-2 text-stone-400">
                          <div className="w-8 h-8 rounded-full border border-dashed border-stone-400 flex items-center justify-center mb-1 text-xs">
                            <Plus className="h-3.5 w-3.5" />
                          </div>
                          <span className="text-[10px] font-semibold text-stone-500">Chamber {index + 1}</span>
                          <span className="text-[8px] text-stone-400 mt-0.5">Empty Slot</span>
                        </div>
                      )}

                      {/* Active Chamber badge */}
                      {activeSlotIndex === index && (
                        <span className="absolute bottom-1 right-1 px-1.5 py-0.5 text-[8px] bg-pink-600 text-white rounded-full font-bold uppercase tracking-wider animate-pulse">
                          Active
                        </span>
                      )}
                    </button>
                  ))}
                </div>

                {/* Simulated luxury golden emblem seal */}
                <div className="mt-5 flex items-center justify-center">
                  <div className="bg-pink-500 hover:bg-pink-600 outline-pink-300 outline-dashed outline-1 border-2 border-white rounded-full w-14 h-14 flex items-center justify-center text-[8px] text-white font-bold shadow-lg shadow-pink-100 text-center uppercase tracking-tighter p-1 leading-none animate-spin-slow">
                    SWEET SEAL
                  </div>
                </div>
              </div>
            </div>

            {/* Category Sweet Picker */}
            <div className="bg-white p-5 rounded-[32px] border border-pink-100/60">
              <h4 className="text-xs font-bold text-stone-700 uppercase tracking-widest mb-3">
                Confectioneries Available to Pack:
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {PRODUCTS.map((prod) => (
                  <button
                    key={prod.id}
                    onClick={() => handleSelectProductForSlot(prod)}
                    className="p-2 border border-stone-200 hover:border-pink-400 hover:bg-pink-50/20 rounded-2xl transition-all cursor-pointer flex flex-col justify-between items-center text-center group"
                  >
                    <div className="w-10 h-10 rounded-full overflow-hidden mb-1.5 border border-stone-150 group-hover:scale-105 transition-transform">
                      <img src={prod.image} alt={prod.name} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                    </div>
                    <div className="text-[11px] font-bold text-stone-900 leading-tight line-clamp-1 max-w-full">
                      {prod.name}
                    </div>
                    <div className="text-[10px] text-stone-500 font-mono mt-1">
                      ${(prod.price / 4).toFixed(2)} portion
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT: Custom Greeting Details & Bill Summary (5 Cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Step 3: Greeting and Seals */}
            <div className="bg-white p-5 sm:p-6 rounded-[32px] border border-pink-100/60 shadow-xs">
              <h3 className="text-xs font-bold text-stone-700 uppercase tracking-widest mb-4 flex items-center gap-1.5">
                <span className="w-5 h-5 rounded-full bg-pink-500 text-white flex items-center justify-center text-[10px] font-bold">3</span>
                Gilded Greeting Envelope Card
              </h3>

              <div className="space-y-4">
                {/* Recipient Input */}
                <div>
                  <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
                    Dear Recipient Name
                  </label>
                  <input
                    type="text"
                    value={recipientName || ''}
                    onChange={(e) => setRecipientName(e.target.value)}
                    placeholder="Grandparents, Dearest Friend, etc..."
                    className="w-full text-xs border border-pink-100 rounded-full px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-pink-200 focus:border-pink-500 bg-stone-50 font-medium"
                  />
                </div>

                {/* Ribbon Select */}
                <div>
                  <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-2">
                    Gilded Bow Ribbon Seal
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {['Crimson Velvet', 'Saffron Silk', 'Emerald Satin'].map((rib) => (
                      <button
                        key={rib}
                        onClick={() => setGiftRibbon(rib)}
                        className={`py-2 text-[10px] font-bold rounded-full border transition-all cursor-pointer ${
                          giftRibbon === rib
                            ? 'bg-pink-500 text-white border-pink-500'
                            : 'bg-stone-50 text-stone-705 border-stone-200 hover:bg-stone-100'
                        }`}
                      >
                        {rib}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Custom Note or Presets */}
                <div>
                  <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
                    Hand-written Note
                  </label>
                  <textarea
                    value={greetingMessage || ''}
                    onChange={(e) => setGreetingMessage(e.target.value)}
                    placeholder="Your custom blessing message written on physical card with hot gold wax..."
                    className="w-full text-xs border border-pink-100 rounded-2xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-200 focus:border-pink-500 bg-stone-50 h-20 resize-none font-medium text-stone-750"
                  />
                  
                  {/* Preset quick buttons */}
                  <div className="mt-2.5">
                    <span className="text-[10px] text-stone-400 font-semibold block mb-1">Quick Greetings Template:</span>
                    <div className="flex flex-col gap-1.5">
                      {presetGreetings.map((greet, idx) => (
                        <button
                          key={idx}
                          onClick={() => setGreetingMessage(greet)}
                          type="button"
                          className="w-full text-left text-[10px] text-pink-600 bg-pink-50/50 hover:bg-pink-100/50 p-2 rounded-full px-4 border border-pink-100/50 truncate cursor-pointer font-bold"
                        >
                          {greet}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Sweets Box Invoice Calculator */}
            <div className="bg-white border-2 border-pink-105 border-pink-100 text-stone-900 p-6 rounded-[32px] shadow-xl shadow-pink-100/50 space-y-4">
              <h4 className="text-lg font-black tracking-tight text-pink-600 border-b border-pink-50 pb-2 flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-orange-500 animate-spin-slow" />
                Box Curations Receipt
              </h4>

              <div className="space-y-2 text-xs font-medium">
                <div className="flex justify-between text-stone-553 text-stone-500">
                  <span>Luxury Box Base & Assembly:</span>
                  <span className="font-mono text-stone-700">$15.00</span>
                </div>
                <div className="flex justify-between text-stone-553 text-stone-500">
                  <span>{selectedStyle.name} Wrap Style:</span>
                  <span className="font-mono text-stone-700">+${packagingFee.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-stone-553 text-stone-500">
                  <span>Delicacy Portion Cost (x4):</span>
                  <span className="font-mono text-stone-700">+${sweetsPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-stone-553 text-stone-500">
                  <span>{giftRibbon} Ribbon & Note:</span>
                  <span className="text-pink-600 font-bold">FREE Incl.</span>
                </div>
                
                <div className="border-t border-pink-50 pt-3 flex justify-between text-sm font-black text-stone-900">
                  <span>Consolidated Box price:</span>
                  <span className="font-mono text-base text-pink-600 font-extrabold">${unitPrice.toFixed(2)}</span>
                </div>
              </div>

              {/* Warnings and Checklist */}
              {!isBoxFull ? (
                <div className="bg-orange-50 border border-orange-200/60 p-3 rounded-2xl flex gap-2.5 text-xs text-orange-800">
                  <CircleAlert className="h-4 w-4 shrink-0 text-orange-600" />
                  <div>
                    <span className="font-bold text-orange-900 block">Empty Chambers Remaining!</span>
                    Please fill all 4 confectionery chambers inside your tray before packing.
                  </div>
                </div>
              ) : (
                <div className="bg-pink-50 border border-pink-200 p-3 rounded-2xl flex gap-2.5 text-xs text-pink-700 font-semibold">
                  <Check className="h-4 w-4 shrink-0 text-pink-600 stroke-[3px]" />
                  <div>
                    <span className="font-black text-pink-900 block">Fully Packed & Secured!</span>
                    All gourmet sections curated perfectly. Card sealed inside your premium gift-wrap.
                  </div>
                </div>
              )}

              {/* Action add Box */}
              <button
                onClick={handleAddBoxToCart}
                disabled={!isBoxFull}
                className={`w-full py-3.5 rounded-full font-bold text-xs sm:text-xs uppercase tracking-widest shadow-lg flex items-center justify-center gap-2 transition-all cursor-pointer ${
                  isBoxFull
                    ? 'bg-pink-500 hover:bg-pink-600 text-white shadow-pink-200'
                    : 'bg-stone-200 text-stone-400 cursor-not-allowed'
                }`}
              >
                Pack & Add Gift Box to Cart
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
