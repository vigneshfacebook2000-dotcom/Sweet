import { useState } from 'react';
import { CartItem } from '../types';
import { Sparkles, Dices, ShoppingBag, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface FlossMixLabProps {
  onAddToCart: (item: Omit<CartItem, 'id'>) => void;
}

interface FlavorCloud {
  id: string;
  name: string;
  colorHex: string;
  bgGradient: string;
  flavorDesc: string;
}

const BASE_FLAVORS: FlavorCloud[] = [
  { id: 'rose', name: 'Damascus Rose', colorHex: '#F472B6', bgGradient: 'from-pink-400 to-rose-300', flavorDesc: 'Delicate floral perfume with cooling benefits.' },
  { id: 'saffron', name: 'Kashmiri Saffron', colorHex: '#F59E0B', bgGradient: 'from-amber-400 to-yellow-300', flavorDesc: 'Warm earthy undertones of hand-pulled saffron strands.' },
  { id: 'mango', name: 'Alphonso Mango', colorHex: '#EA580C', bgGradient: 'from-orange-500 to-amber-350', flavorDesc: 'Ripe tropical nectar notes of the King of fruits.' },
  { id: 'kulfi', name: 'Malai Rabdi Kulfi', colorHex: '#FEF08A', bgGradient: 'from-yellow-100 to-cream-100', flavorDesc: 'Dense, rich milk caramelization and sweet vanilla pods.' },
  { id: 'lavender', name: 'Celestial Lavender', colorHex: '#C084FC', bgGradient: 'from-purple-400 to-violet-300', flavorDesc: 'Relaxing, soothing floral trails of lavender blossoms.' },
  { id: 'cardamom', name: 'Elaichi Cardamom Jari', colorHex: '#6EE7B7', bgGradient: 'from-emerald-300 to-teal-200', flavorDesc: 'Sharp, refreshing spiced undertones that bind flavors.' },
];

export default function FlossMixLab({ onAddToCart }: FlossMixLabProps) {
  const [flavorA, setFlavorA] = useState<FlavorCloud>(BASE_FLAVORS[0]);
  const [flavorB, setFlavorB] = useState<FlavorCloud>(BASE_FLAVORS[1]);
  const [cloudSize, setCloudSize] = useState<'standard' | 'double' | 'royal'>('double');
  const [customCloudName, setCustomCloudName] = useState('');
  const [isSpinning, setIsSpinning] = useState(false);
  const [showMixAdded, setShowMixAdded] = useState(false);

  const getCloudSizeParams = () => {
    switch (cloudSize) {
      case 'standard': return { scale: 0.8, price: 6.99, label: 'Nostalgia Cup (50g)' };
      case 'double': return { scale: 1.0, price: 9.99, label: 'Grand Carnival Bucket (100g)' };
      case 'royal': return { scale: 1.25, price: 14.99, label: 'Shahi Celebration Dome (200g)' };
    }
  };

  const currentPrice = getCloudSizeParams().price;

  const handleRandomizeName = () => {
    const prefixes = ['Shahi', 'Majestic', 'Festival', 'Whimsical', 'Devi', 'Vasant', 'Sufi', 'Rangoli'];
    const suffixes = ['Nirvana Cloud', 'Floss Dream', 'Mithai Breeze', 'Aura Spun', 'Cotton Castle', 'Vapor Delight'];
    const rPrefix = prefixes[Math.floor(Math.random() * prefixes.length)];
    const rSuffix = suffixes[Math.floor(Math.random() * suffixes.length)];
    setCustomCloudName(`${rPrefix} ${flavorA.name.split(' ')[0]}-${flavorB.name.split(' ')[0]} ${rSuffix}`);
  };

  const handleSpinCloud = () => {
    setIsSpinning(true);
    setTimeout(() => {
      setIsSpinning(false);
    }, 1500);
  };

  const handleAddCustomCloudToCart = () => {
    const finalName = customCloudName || `${flavorA.name} & ${flavorB.name} Fusion Floss`;
    
    onAddToCart({
      isCustomBox: false,
      product: {
        id: `custom-floss-${Date.now()}`,
        name: finalName,
        description: `Custom spun confection. A gourmet fusion of ${flavorA.name} and ${flavorB.name} spun in ${getCloudSizeParams().label}.`,
        price: currentPrice,
        image: '/src/assets/images/cotton_candy_cones_1781864665968.jpg',
        category: 'floss',
        tags: ['Custom Spun', 'Artisan Mix Lab'],
      },
      quantity: 1,
      selectedWeight: getCloudSizeParams().label,
      selectedOptions: [flavorA.name, flavorB.name],
    });

    setShowMixAdded(true);
    setTimeout(() => setShowMixAdded(false), 3000);
    setCustomCloudName('');
  };

  return (
    <div className="py-12 bg-gradient-to-b from-[#FFF9FB] to-white" id="floss-mix-lab">
      
      {/* Toast */}
      <AnimatePresence>
        {showMixAdded && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-pink-600 border border-pink-500 text-pink-50 px-5 py-3 rounded-2xl shadow-2xl"
          >
            <div className="bg-white text-pink-600 rounded-full p-1 leading-none flex items-center justify-center">
              <Check className="h-4 w-4 stroke-[3px]" />
            </div>
            <div>
              <p className="font-bold text-xs text-pink-100">Added Custom Cloud</p>
              <p className="text-xs font-bold text-white">Your custom blended spun cotton candy has been packed.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Lab Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-pink-50 border border-pink-100 text-pink-600 rounded-full text-[10px] font-bold uppercase tracking-wider mb-3">
            <Sparkles className="h-3.5 w-3.5 text-pink-500" />
            Mithai-Cotton Candy Fusion Lab
          </span>
          <h2 className="text-2xl sm:text-3xl text-pink-600 font-extrabold mb-3 tracking-tight">
            The Interactive Cotton Candy Cloud Spinner
          </h2>
          <p className="text-stone-600 text-xs sm:text-sm">
            Nostalgic county fairs meet royal sweet flavors. Blend your favorite botanical bases to create a real-time color-swirling organic floss cloud inside our premium jar packaging.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* SELECTION FLAVORS AND INPUTS (7 Cols) */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            
            {/* Color Swirl Selectors */}
            <div className="bg-white p-5 sm:p-6 rounded-[32px] border border-pink-100/60 shadow-xs space-y-6">
              
              {/* Flavor A Column */}
              <div>
                <span className="text-[10px] uppercase font-bold text-stone-500 tracking-wider">Select Primary Floss Base (A)</span>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 mt-2">
                  {BASE_FLAVORS.map((flavor) => (
                    <button
                      key={`a-${flavor.id}`}
                      onClick={() => { setFlavorA(flavor); handleSpinCloud(); }}
                      className={`p-2 rounded-2xl border flex flex-col items-center justify-center transition-all cursor-pointer ${
                        flavorA.id === flavor.id 
                          ? 'border-pink-500 ring-4 ring-pink-100 bg-pink-50/10' 
                          : 'border-stone-200 hover:border-stone-350'
                      }`}
                    >
                      <div className="w-6 h-6 rounded-full shadow-inner mb-1" style={{ backgroundColor: flavor.colorHex }} />
                      <span className="text-[9px] font-bold text-stone-700 text-center leading-none truncate max-w-full">{flavor.name.split(' ')[0]}</span>
                    </button>
                  ))}
                </div>
                <p className="text-[10px] text-stone-500 mt-2 italic">
                  Flavor Profile: {flavorA.flavorDesc}
                </p>
              </div>

              {/* Flavor B Column */}
              <div>
                <span className="text-[10px] uppercase font-bold text-stone-500 tracking-wider">Select Secondary Infusion Base (B)</span>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 mt-2">
                  {BASE_FLAVORS.map((flavor) => (
                    <button
                      key={`b-${flavor.id}`}
                      onClick={() => { setFlavorB(flavor); handleSpinCloud(); }}
                      className={`p-2 rounded-2xl border flex flex-col items-center justify-center transition-all cursor-pointer ${
                        flavorB.id === flavor.id 
                          ? 'border-pink-500 ring-4 ring-pink-100 bg-pink-50/10' 
                          : 'border-stone-200 hover:border-stone-350'
                      }`}
                    >
                      <div className="w-6 h-6 rounded-full shadow-inner mb-1" style={{ backgroundColor: flavor.colorHex }} />
                      <span className="text-[9px] font-bold text-stone-700 text-center leading-none truncate max-w-full">{flavor.name.split(' ')[0]}</span>
                    </button>
                  ))}
                </div>
                <p className="text-[10px] text-stone-500 mt-2 italic">
                  Flavor Profile: {flavorB.flavorDesc}
                </p>
              </div>

            </div>

            {/* Cloud Size selector */}
            <div className="bg-white p-5 rounded-[32px] border border-pink-100/60 shadow-xs">
              <span className="text-[10px] uppercase font-bold text-stone-500 tracking-wider block mb-2">Cloud Container Size</span>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: 'standard', label: 'Mini Nostalgia Cup', detail: '50g Portion Jar' },
                  { id: 'double', label: 'Grand Carnival', detail: '100g Feast Jar' },
                  { id: 'royal', label: 'Shahi Royal Dome', detail: '200g Massive Jar' },
                ].map((sz) => (
                  <button
                    key={sz.id}
                    onClick={() => { setCloudSize(sz.id as any); handleSpinCloud(); }}
                    className={`p-3 rounded-2xl border text-left cursor-pointer transition-all ${
                      cloudSize === sz.id
                        ? 'border-pink-500 bg-pink-50/20 shadow-xs ring-4 ring-pink-100 font-bold text-pink-600'
                        : 'border-stone-200 hover:bg-stone-50'
                    }`}
                  >
                    <div className="text-xs font-bold text-stone-900">{sz.label}</div>
                    <div className="text-[10px] text-stone-500">{sz.detail}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Naming Block */}
            <div className="bg-white p-5 rounded-[32px] border border-pink-100/60 shadow-xs">
              <span className="text-[10px] uppercase font-bold text-stone-500 tracking-wider block mb-1.5">Label Your Custom Jar Cloud</span>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={customCloudName}
                  onChange={(e) => setCustomCloudName(e.target.value)}
                  placeholder={`${flavorA.name.split(' ')[0]} & ${flavorB.name.split(' ')[0]} Floss Magic`}
                  className="flex-grow text-xs border border-pink-100 rounded-full px-4 py-2.5 bg-stone-50 text-stone-800 font-bold focus:outline-none focus:ring-2 focus:ring-pink-200 focus:border-pink-500"
                />
                <button
                  onClick={handleRandomizeName}
                  type="button"
                  className="px-5 bg-pink-50 hover:bg-pink-100 border border-pink-150 rounded-full flex items-center justify-center gap-1.5 text-pink-605 text-pink-600 text-xs font-bold cursor-pointer transition-colors"
                  title="Randomize custom name"
                >
                  <Dices className="h-4 w-4" />
                  Spin Name
                </button>
              </div>
            </div>

          </div>

          {/* VIRTUAL ANIMATED CANVAS PREVIEW (5 Cols) */}
          <div className="lg:col-span-5 bg-linear-to-b from-stone-900 to-stone-950 text-white rounded-[32px] p-6 flex flex-col justify-between items-center relative overflow-hidden shadow-2xl border border-stone-850 min-h-[400px]">
            
            {/* Spinning background stardust stars */}
            <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:16px_16px] opacity-40"></div>

            <div className="text-center w-full z-10 border-b border-stone-800 pb-3">
              <span className="text-[9px] uppercase tracking-widest text-pink-400 font-bold">Spinning Live Chamber</span>
              <h3 className="font-sans text-sm font-bold text-pink-100 truncate max-w-full">
                {customCloudName || `${flavorA.name.split(' ')[0]} & ${flavorB.name.split(' ')[0]} Swirl`}
              </h3>
            </div>

            {/* FLUFFY SPINNING COTTON CANDY CLOUD PREVIEW */}
            <div className="relative w-full flex items-center justify-center h-52">
              
              {/* Wooden candy stick handle */}
              <div className="absolute bottom-4 top-1/2 left-1/2 w-1.5 bg-amber-100 rounded-sm origin-top -translate-x-1/2 rotate-1 shadow-sm border-r border-amber-300"></div>

              {/* Cloud container rendering */}
              <motion.div
                animate={isSpinning ? { rotate: [0, 360, 720], scale: [1, 1.15, 1] } : { rotate: 360 }}
                transition={isSpinning ? { duration: 1.5, ease: 'easeInOut' } : { duration: 25, repeat: Infinity, ease: 'linear' }}
                className="relative rounded-full filter blur-[1px]"
                style={{
                  width: '160px',
                  height: '140px',
                  scale: getCloudSizeParams().scale,
                }}
              >
                {/* Overlay multiple cloud layers with dynamic CSS gradients representing the mixed flavors */}
                <div 
                  className="absolute inset-0 rounded-full opacity-80 shadow-2xl shadow-violet-500/10 mix-blend-screen transition-all duration-700"
                  style={{
                    background: `radial-gradient(circle at 30% 30%, ${flavorA.colorHex}, transparent), radial-gradient(circle at 70% 70%, ${flavorB.colorHex}, transparent)`,
                    filter: 'drop-shadow(0 0 10px rgba(255,255,255,0.15))',
                  }}
                />
                
                {/* Secondary fluffy overlay cloud layer */}
                <div 
                  className="absolute -inset-1.5 rounded-full opacity-60 mix-blend-screen transition-all duration-700"
                  style={{
                    background: `radial-gradient(circle at 70% 30%, ${flavorB.colorHex}, transparent), radial-gradient(circle at 30% 70%, ${flavorA.colorHex}, transparent)`,
                    filter: 'blur(3px)',
                  }}
                />

                {/* Sparkling edible glitter particles */}
                <div className="absolute inset-6 pointer-events-none">
                  {[...Array(5)].map((_, i) => (
                    <span
                      key={i}
                      className="absolute w-1 h-1 bg-white rounded-full opacity-70 animate-ping"
                      style={{
                        top: `${Math.random() * 80}%`,
                        left: `${Math.random() * 80}%`,
                        animationDelay: `${i * 0.3}s`,
                      }}
                    />
                  ))}
                </div>
              </motion.div>

              {/* Holographic sweet mist indicators */}
              <div className="absolute text-center bottom-2 text-[9px] text-stone-500 select-none animate-pulse">
                Swipe bases to mix • Click button to preview swirl rotation
              </div>
            </div>

            {/* INVOICE & ACTION */}
            <div className="w-full space-y-3 z-10 pt-4 border-t border-stone-800">
              <div className="flex justify-between items-center text-xs">
                <div>
                  <span className="text-[10px] text-stone-400 block uppercase">Blending price</span>
                  <span className="font-mono text-base font-extrabold text-pink-400">${currentPrice}</span>
                </div>
                <button
                  onClick={handleSpinCloud}
                  className="px-4 py-1.5 bg-pink-500 hover:bg-pink-650 hover:bg-pink-600 text-white border border-transparent text-[10px] font-bold rounded-full uppercase tracking-wide cursor-pointer transition-colors"
                >
                  Spin Cylinder
                </button>
              </div>

              <button
                onClick={handleAddCustomCloudToCart}
                className="w-full py-3.5 bg-pink-500 hover:bg-pink-600 text-white font-bold rounded-full text-xs uppercase tracking-widest transition-all shadow-lg shadow-pink-200 flex items-center justify-center gap-2 cursor-pointer"
              >
                <ShoppingBag className="h-4 w-4" />
                Dose and Add Custom Cloud
              </button>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}
