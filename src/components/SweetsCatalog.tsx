import React, { useState } from 'react';
import { Product, CartItem } from '../types';
import { PRODUCTS } from '../data';
import { Sparkles, ShoppingBag, Check, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SweetsCatalogProps {
  onAddToCart: (item: Omit<CartItem, 'id'>) => void;
  openCustomizer: () => void;
}

export default function SweetsCatalog({ onAddToCart, openCustomizer }: SweetsCatalogProps) {
  const [activeCategory, setActiveCategory] = useState<'all' | 'mithai' | 'chikki' | 'floss'>('all');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedWeight, setSelectedWeight] = useState<string>('');
  const [selectedOption, setSelectedOption] = useState<string>('');
  const [quantities, setQuantities] = useState<number>(1);
  const [showAddedToast, setShowAddedToast] = useState(false);
  const [addedItemName, setAddedItemName] = useState('');

  const filteredProducts = activeCategory === 'all' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === activeCategory);

  const openDetails = (product: Product) => {
    setSelectedProduct(product);
    setSelectedWeight(product.weightOptions ? product.weightOptions[0] : '');
    setSelectedOption(product.customizationOptions ? product.customizationOptions[0] : '');
    setQuantities(1);
  };

  const handleAddToCartDirect = (product: Product, event: React.MouseEvent) => {
    event.stopPropagation();
    const defaultWeight = product.weightOptions ? product.weightOptions[0] : 'Standard';
    const defaultOption = product.customizationOptions ? product.customizationOptions[0] : '';
    
    onAddToCart({
      isCustomBox: false,
      product,
      quantity: 1,
      selectedWeight: defaultWeight,
      selectedOptions: defaultOption ? [defaultOption] : [],
    });

    setAddedItemName(product.name);
    setShowAddedToast(true);
    setTimeout(() => {
      setShowAddedToast(false);
    }, 3000);
  };

  const handleAddToCartModal = () => {
    if (!selectedProduct) return;

    onAddToCart({
      isCustomBox: false,
      product: selectedProduct,
      quantity: quantities,
      selectedWeight: selectedWeight || 'Standard',
      selectedOptions: selectedOption ? [selectedOption] : [],
    });

    setAddedItemName(`${selectedProduct.name} (${selectedWeight || 'Standard'})`);
    setSelectedProduct(null);
    setShowAddedToast(true);
    setTimeout(() => {
      setShowAddedToast(false);
    }, 3000);
  };

  return (
    <div className="py-12" id="sweets-catalog">
      {/* Toast Notification */}
      <AnimatePresence>
        {showAddedToast && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-pink-650 bg-pink-600 border border-pink-400 text-white px-5 py-3 rounded-full shadow-2xl shadow-pink-200"
          >
            <div className="bg-white text-pink-600 rounded-full p-1">
              <Check className="h-4 w-4 stroke-[3px]" />
            </div>
            <div>
              <p className="font-bold text-xs text-pink-100">Added to Shopping Plate</p>
              <p className="text-sm font-black text-white max-w-xs truncate">{addedItemName}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1 bg-pink-50 border border-pink-100 text-pink-600 rounded-full text-xs font-bold uppercase tracking-wider mb-3 shadow-2xs"
          >
            <Sparkles className="h-3.5 w-3.5 text-pink-500 animate-pulse" />
            Handcrafted with Ghee & Love
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl bg-gradient-to-r from-pink-600 to-orange-500 bg-clip-text text-transparent font-black mb-3 tracking-tight"
          >
            Explore the Gourmet Boutique
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-stone-600 text-sm sm:text-base leading-relaxed"
          >
            Savor centuries-old royal Indian sweets, crunchy double-roasted chikkis, and our whimsical botanical cotton candy floss clouds spun with authentic saffron and rose.
          </motion.p>
        </div>

        {/* Categories Tab selector */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-10">
          {[
            { id: 'all', label: 'All Confectionery' },
            { id: 'mithai', label: 'Traditional Mithai' },
            { id: 'chikki', label: 'Artisanal Chikkis' },
            { id: 'floss', label: 'Cotton Candy Floss' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id as any)}
              className={`px-5 sm:px-6 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-gradient-to-r from-pink-500 to-orange-500 text-white shadow-md shadow-pink-200'
                  : 'bg-white hover:bg-pink-50/50 text-stone-600 border border-pink-100/50 hover:text-pink-600'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Promo Hero for Custom Box Packing */}
        <div className="mb-12 bg-linear-to-r from-pink-50/80 via-orange-50/60 to-pink-50/30 border border-pink-100/80 rounded-[32px] p-6 sm:p-8 shadow-2xs flex flex-col md:flex-row items-center gap-6 justify-between">
          <div className="max-w-xl">
            <span className="text-xs font-bold text-pink-600 bg-pink-150 bg-pink-50 px-3 py-1 rounded-full uppercase tracking-wider mb-2 inline-block">
              Festive Packaging Mode
            </span>
            <h3 className="text-xl sm:text-2xl font-black text-pink-610 text-pink-600 mb-2 leading-tight">
              Curate Your Own Custom Mithai & Floss Box
            </h3>
            <p className="text-stone-605 text-stone-600 text-xs sm:text-sm leading-relaxed">
              Mix Traditional Sweets, Crunchy Chikki barks, and Melt-in-mouth Cotton Candy into an intricately designed custom gift box. Choose custom gold wrapping and write a custom holiday greeting card for your beloved ones!
            </p>
          </div>
          <button
            onClick={openCustomizer}
            className="w-full md:w-auto px-6 py-3.5 bg-pink-500 hover:bg-pink-605 hover:bg-pink-600 text-white rounded-full font-bold text-xs sm:text-sm shadow-lg shadow-pink-200 transition-all flex items-center justify-center gap-2 group cursor-pointer"
          >
            Custom Box Builder
            <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>

        {/* Grid display */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
          {filteredProducts.map((p) => (
            <motion.div
              key={p.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              onClick={() => openDetails(p)}
              className="group bg-white rounded-[32px] border border-pink-100/40 overflow-hidden shadow-xs hover:shadow-2xl hover:shadow-pink-100/40 hover:border-pink-300 transition-all duration-300 flex flex-col h-full cursor-pointer"
            >
              <div className="relative aspect-4/3 bg-stone-50 overflow-hidden w-full">
                <img
                  src={p.image}
                  alt={p.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                  <span className={`px-2.5 py-1 text-[10px] font-bold rounded-md uppercase tracking-wider ${
                    p.category === 'mithai' ? 'bg-pink-100 text-pink-650 text-pink-600' :
                    p.category === 'chikki' ? 'bg-orange-100 text-orange-650 text-orange-600' :
                    'bg-sky-100 text-sky-650 text-sky-600 bg-sky-100/90'
                  }`}>
                    {p.category === 'mithai' ? 'Mithai' : p.category === 'chikki' ? 'Chikki' : 'Floss Cloud'}
                  </span>
                </div>
              </div>

              <div className="p-5 flex flex-col flex-grow justify-between">
                <div>
                  <h4 className="text-sm sm:text-base font-black text-stone-900 group-hover:text-pink-600 transition-colors line-clamp-1 mb-1">
                    {p.name}
                  </h4>
                  <p className="text-xs text-stone-500 line-clamp-2 mb-3.5 min-h-[2rem]">
                    {p.description}
                  </p>
                  
                  {/* Tags */}
                  <div className="flex flex-wrap gap-1 mb-4">
                    {p.tags.slice(0, 2).map((t) => (
                      <span key={t} className="text-[10px] text-pink-500 font-semibold bg-pink-50/50 px-2 py-0.5 rounded-full">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-pink-100/10">
                  <div>
                    <span className="text-[11px] text-stone-500 block uppercase tracking-wide">As Low As</span>
                    <span className="font-mono text-base font-bold text-stone-900">${p.price}</span>
                  </div>
                  
                  <button
                    onClick={(e) => handleAddToCartDirect(p, e)}
                    className="p-2.5 bg-pink-50 hover:bg-pink-500 text-pink-620 text-pink-600 hover:text-white rounded-full transition-all duration-300 hover:scale-105 cursor-pointer"
                    title="Add base option to Cart"
                  >
                    <ShoppingBag className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Product Detail Customization Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white rounded-[32px] w-full max-w-2xl overflow-hidden shadow-2xl relative border border-pink-50 flex flex-col md:flex-row max-h-[90vh] md:max-h-none"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 z-10 p-1.5 rounded-full bg-white/80 hover:bg-white text-stone-800 hover:text-pink-600 shadow-sm border border-pink-100 cursor-pointer"
              >
                ✕
              </button>

              <div className="md:w-1/2 relative bg-stone-50 h-56 md:h-auto">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-5 md:hidden">
                  <h3 className="text-lg font-black text-white leading-tight">
                    {selectedProduct.name}
                  </h3>
                </div>
              </div>

              <div className="md:w-1/2 p-6 overflow-y-auto flex flex-col justify-between max-h-[60vh] md:max-h-[500px]">
                <div>
                  <div className="hidden md:block">
                    <span className="text-[10px] font-bold text-pink-600 bg-pink-50 px-2.5 py-1 rounded-full tracking-widest uppercase mb-2 inline-block">
                      {selectedProduct.category}
                    </span>
                    <h3 className="text-xl font-black text-stone-900 mb-2 leading-tight">
                      {selectedProduct.name}
                    </h3>
                  </div>
                  <p className="text-stone-600 text-xs sm:text-sm mb-4 leading-relaxed">
                    {selectedProduct.description}
                  </p>

                  <div className="space-y-4 pt-4 border-t border-pink-55 border-pink-50">
                    {/* Weight Selection */}
                    {selectedProduct.weightOptions && (
                      <div>
                        <label className="block text-xs font-bold text-stone-750 uppercase tracking-wider mb-2">
                          Choose Package Portion / Size
                        </label>
                        <div className="flex flex-wrap gap-1.5">
                          {selectedProduct.weightOptions.map((weight) => (
                            <button
                              key={weight}
                              onClick={() => setSelectedWeight(weight)}
                              className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold border transition-all cursor-pointer ${
                                selectedWeight === weight
                                  ? 'bg-pink-500 text-white border-pink-500 shadow-sm'
                                  : 'bg-stone-50 text-stone-700 border-stone-200 hover:bg-pink-50/20'
                              }`}
                            >
                              {weight}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Customization Options */}
                    {selectedProduct.customizationOptions && (
                      <div>
                        <label className="block text-xs font-bold text-stone-750 uppercase tracking-wider mb-2">
                          {selectedProduct.customizationLabel || 'Confectionery Customizations'}
                        </label>
                        <div className="flex flex-wrap gap-1.5">
                          {selectedProduct.customizationOptions.map((opt) => (
                            <button
                              key={opt}
                              onClick={() => setSelectedOption(opt)}
                              className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                                selectedOption === opt
                                  ? 'bg-pink-50 border-pink-300 text-pink-700 shadow-2xs'
                                  : 'bg-stone-50 text-stone-600 border-stone-100 hover:bg-pink-50/20'
                              }`}
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Features list */}
                    {selectedProduct.features && (
                      <div>
                        <h5 className="text-[10px] font-black text-pink-500 uppercase tracking-widest mb-1.5">
                          Purity Highlights
                        </h5>
                        <ul className="text-xs text-stone-600 space-y-1 pl-4 list-disc">
                          {selectedProduct.features.map((f, i) => (
                            <li key={i}>{f}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Quantity Selector */}
                    <div className="flex items-center gap-4 pt-1">
                      <span className="text-xs font-bold text-stone-705 uppercase tracking-wider">
                        Quantity
                      </span>
                      <div className="flex items-center bg-stone-100 rounded-full p-1 border border-stone-200/50">
                        <button
                          onClick={() => setQuantities(q => Math.max(1, q - 1))}
                          className="w-8 h-8 flex items-center justify-center text-stone-600 hover:bg-stone-200 rounded-full transition-all cursor-pointer font-bold text-sm"
                        >
                          －
                        </button>
                        <span className="w-10 text-center font-mono font-bold text-stone-800 text-sm">
                          {quantities}
                        </span>
                        <button
                          onClick={() => setQuantities(q => q + 1)}
                          className="w-8 h-8 flex items-center justify-center text-stone-600 hover:bg-stone-200 rounded-full transition-all cursor-pointer font-bold text-sm"
                        >
                          ＋
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-pink-50 flex items-center justify-between gap-4 mt-6">
                  <div>
                    <span className="text-[10px] text-stone-500 block uppercase tracking-wide">Total Price</span>
                    <span className="font-mono text-xl font-black text-stone-900">
                      ${(selectedProduct.price * quantities).toFixed(2)}
                    </span>
                  </div>
                  
                  <button
                    onClick={handleAddToCartModal}
                    className="flex-grow px-5 py-3.5 bg-pink-500 hover:bg-pink-600 text-white font-bold rounded-full text-xs sm:text-sm transition-all shadow-lg shadow-pink-200 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <ShoppingBag className="h-4 w-4" />
                    Place in Shopping Plate
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
