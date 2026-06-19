import { useState, useEffect } from 'react';
import { Order } from '../types';
import { ChefHat, Scroll, CheckCircle2, Navigation, PartyPopper, Flame, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface OrderTrackerProps {
  order: Order;
  onNewOrder: () => void;
}

interface TrackingStage {
  id: Order['status'];
  title: string;
  description: string;
  lottieMock: string;
  purityBadge: string;
}

const TRACKING_STAGES: TrackingStage[] = [
  {
    id: 'ordered',
    title: 'Auspicious Saffron Measured',
    description: 'Order ledger received. Ground Kashmiri Saffron measured, and pure organic double-churned country ghee is preheating to standard temperature.',
    lottieMock: '🔥 Ghee boiling',
    purityBadge: '100% Shahi Ledger Verified',
  },
  {
    id: 'crystallizing',
    title: 'Sugar Crystallizing & Kneading',
    description: 'Sweet karigars are reducing biological milk solids, roasting cashew kernels, and folding jaggery syrup for your crispy chikkis.',
    lottieMock: '🍯 Jaggery reduction',
    purityBadge: 'Saturated Ghee Aroma Checked',
  },
  {
    id: 'handcrafting',
    title: 'Partition Tray Packing',
    description: 'Fresh sweets are sliced into clean diamond wedges. Customized products placed neatly into separate insulated chambers inside your chosen box tray.',
    lottieMock: '📦 Chamber partitioning',
    purityBadge: 'Hygienic Hands Verified',
  },
  {
    id: 'gilded',
    title: 'Gilded Wax-Stamped Sealing',
    description: 'The lid is closed. Satin bow double knot tied. Your personalized card inserted into an envelope, hot emerald wax dropped, and golden seal hand-pressed.',
    lottieMock: '🏷️ Wax-seal press',
    purityBadge: 'Sealed Gilded Card Authenticated',
  },
  {
    id: 'shipped',
    title: 'Auspicious Delivery Enroute',
    description: 'Your sweets box is nestled in custom thermal carriers to protect the fresh ghee crust. Rider is riding on fast auspice route to your destination!',
    lottieMock: '🚴 Enroute on auspicious path',
    purityBadge: 'Preserved Ghee Aroma Guarantee',
  },
  {
    id: 'delivered',
    title: 'Sweets Delivered at Platter',
    description: 'Delicacies have arrived at your doorstep! Placed with grace on brass platters. Time for auspicious traditional sweet tasting!',
    lottieMock: '🪔 Sweets Plattered',
    purityBadge: 'Abundance & Joy Welcomed',
  },
];

export default function OrderTracker({ order, onNewOrder }: OrderTrackerProps) {
  const [currentStageIndex, setCurrentStageIndex] = useState(0);
  const [showCelebration, setShowCelebration] = useState(false);

  // Automatically advance stages over time for live demo presentation
  useEffect(() => {
    if (currentStageIndex < TRACKING_STAGES.length - 1) {
      const timer = setTimeout(() => {
        setCurrentStageIndex((prev) => prev + 1);
      }, 7000); // 7 seconds per simulated cooking stage
      return () => clearTimeout(timer);
    } else {
      setShowCelebration(true);
    }
  }, [currentStageIndex]);

  const handleAdvanceStep = () => {
    if (currentStageIndex < TRACKING_STAGES.length - 1) {
      setCurrentStageIndex((prev) => {
        const next = prev + 1;
        if (next === TRACKING_STAGES.length - 1) {
          setShowCelebration(true);
        }
        return next;
      });
    }
  };

  const currentStage = TRACKING_STAGES[currentStageIndex];

  return (
    <div className="py-12 bg-[#FFF4F7]/40 min-h-screen">
      
      {/* Visual Fireworks Celebration on Delivered */}
      <AnimatePresence>
        {showCelebration && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 pointer-events-none z-40 bg-radial from-pink-500/5 to-transparent flex items-center justify-center"
          >
            <div className="absolute top-1/4 left-1/4 w-32 h-32 rounded-full border border-pink-300 border-dashed animate-ping opacity-30"></div>
            <div className="absolute bottom-1/4 right-1/4 w-40 h-40 rounded-full border border-orange-300 border-dashed animate-ping opacity-30" style={{ animationDelay: '0.5s' }}></div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Tracker Header */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-pink-100 shadow-xl shadow-pink-100/5 mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-pink-100 text-pink-600 rounded-full text-[10px] font-black uppercase tracking-wider">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Prepaid Order Secured
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-stone-900 leading-tight">
              Tracking Order: <span className="text-pink-600 font-mono font-black">{order.id}</span>
            </h2>
            <p className="text-xs text-stone-500 font-semibold">
              Recipient <span className="font-extrabold text-[#FF3B7A]">{order.customerInfo.name}</span> • Preferred auspicious slot: <span className="text-pink-500 font-black">{order.customerInfo.deliveryTimeSlot}</span>
            </p>
          </div>

          <button
            onClick={onNewOrder}
            className="px-6 py-3 bg-[#FF3B7A] hover:bg-[#E02D67] text-white font-bold text-xs rounded-full shadow-lg shadow-pink-200 cursor-pointer tracking-widest uppercase transition-all"
          >
            ← Fill another shopping plate
          </button>
        </div>

        {/* TRACKER CHART PIPELINE CONTAINER */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* TRACKING PROGRESS TREE (7 Cols) */}
          <div className="lg:col-span-8 bg-white p-6 rounded-3xl border border-pink-100 shadow-2xs space-y-8">
            
            <div className="flex justify-between items-center border-b border-pink-50 pb-3">
              <h3 className="text-sm font-black text-pink-600 flex items-center gap-2">
                <ChefHat className="h-4.5 w-4.5 text-[#FF3B7A] animate-pulse" />
                Live Handcrafting Progress
              </h3>
              
              <button
                onClick={handleAdvanceStep}
                disabled={currentStageIndex === TRACKING_STAGES.length - 1}
                className="text-[10px] bg-pink-50 hover:bg-pink-100 text-pink-700 px-3 py-1.5 rounded-full border border-pink-100 font-black uppercase tracking-wider transition-colors cursor-pointer disabled:opacity-40"
              >
                🍳 Speed Up cooking time
              </button>
            </div>

            {/* Simulated stage active highlight card */}
            <div className="bg-gradient-to-tr from-pink-50 to-orange-50/70 p-5 rounded-2xl border border-pink-100 flex gap-4 items-start relative overflow-hidden">
              <div className="absolute top-0 right-0 p-2 text-[8px] bg-[#FF3B7A] text-white font-black rounded-bl-xl uppercase tracking-widest animate-pulse shadow">
                Active Stage
              </div>
              <div className="w-12 h-12 rounded-full bg-[#FF3B7A] text-pink-50 flex items-center justify-center font-black text-lg shadow-md shrink-0">
                {currentStageIndex + 1}
              </div>
              <div className="space-y-1">
                <span className="text-[10px] font-black text-pink-600 uppercase tracking-widest block font-sans">
                  {currentStage.purityBadge}
                </span>
                <h4 className="text-sm font-black text-[#FF3B7A]">
                  {currentStage.title}
                </h4>
                <p className="text-xs text-stone-600 leading-relaxed font-semibold">
                  {currentStage.description}
                </p>
                <div className="pt-2 text-[10px] font-mono font-medium text-pink-700 bg-pink-100/40 px-2.5 py-1 rounded inline-block">
                  Status: <span className="font-extrabold text-pink-600">{currentStage.lottieMock}</span>
                </div>
              </div>
            </div>

            {/* Stepper tree timeline */}
            <div className="space-y-6 pl-4 relative before:absolute before:left-6 before:top-2 before:bottom-2 before:w-[2px] before:bg-pink-100">
              {TRACKING_STAGES.map((stage, index) => {
                const isPassed = index < currentStageIndex;
                const isActive = index === currentStageIndex;
                
                return (
                  <div key={stage.id} className="flex gap-4 items-start relative">
                    <div className={`w-4 h-4 rounded-full border-2 z-10 transition-all ${
                      isPassed ? 'bg-[#FF3B7A] border-[#FF3B7A] shadow' : 
                      isActive ? 'bg-orange-400 border-orange-400 shadow-lg scale-125' : 
                      'bg-white border-pink-200'
                    }`} />
                    
                    <div className="space-y-0.5">
                      <h5 className={`text-xs font-bold leading-none ${
                        isPassed ? 'text-pink-600' :
                        isActive ? 'text-pink-750 text-stone-900 font-black text-sm' :
                        'text-pink-200'
                      }`}>
                        Stage {index + 1}: {stage.title}
                        {isPassed && <span className="text-[8px] text-pink-600 bg-pink-50 px-2 py-0.5 rounded-full font-black uppercase inline-block ml-2 tracking-widest">Ready</span>}
                      </h5>
                      <span className="text-[10px] text-stone-400 block max-w-md italic font-semibold">
                        {isPassed ? 'Completed and logged.' : 'Tending ingredients.'}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>

          {/* SIDE RECEIPT SUMMARY (4 Cols) */}
          <div className="lg:col-span-4 bg-white/90 text-stone-700 p-6 rounded-3xl border border-pink-100 shadow-xl shadow-pink-100/5 space-y-6">
            
            <div className="border-b border-pink-50 pb-3">
              <h4 className="text-sm font-black text-[#FF3B7A] flex items-center gap-1.5">
                <Scroll className="h-4 w-4" />
                Ledger Invoice
              </h4>
              <p className="text-[10px] text-pink-400 uppercase tracking-widest font-bold">
                Purity, Authenticity, Traditional
              </p>
            </div>

            {/* Order Items List */}
            <div className="space-y-3.5 max-h-48 overflow-y-auto">
              {order.items.map((item, idx) => (
                <div key={idx} className="text-xs space-y-1">
                  <div className="flex justify-between font-bold text-stone-900 leading-tight">
                    <span>{item.isCustomBox ? `Partition box (${item.customBoxDetails?.recipientName})` : item.product?.name}</span>
                    <span className="font-mono font-black text-[#FF3B7A]">x{item.quantity}</span>
                  </div>
                  
                  {item.isCustomBox && item.customBoxDetails && (
                    <div className="text-[9px] text-stone-500 italic">
                      {item.customBoxDetails.greetingMessage}
                    </div>
                  )}

                  {!item.isCustomBox && (
                    <div className="text-[9px] text-stone-500 italic">
                      Portion: {item.selectedWeight} • {item.selectedOptions?.join(', ')}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Pricing details */}
            <div className="border-t border-pink-50 pt-4 space-y-2 text-xs">
              <div className="flex justify-between text-stone-500 font-semibold">
                <span>Sweets Sum:</span>
                <span className="font-mono font-bold">${order.subtotal.toFixed(2)}</span>
              </div>
              {order.packagingFee > 0 && (
                <div className="flex justify-between text-stone-500 font-semibold">
                  <span>Assembly/Wrap Tray:</span>
                  <span className="font-mono font-bold">${order.packagingFee.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-stone-500 font-semibold">
                <span>Auspicious Rider Enroute:</span>
                <span className="font-mono font-bold">${order.deliveryFee.toFixed(2)}</span>
              </div>
              
              <div className="border-t border-pink-50 pt-3 flex justify-between text-xs font-black uppercase text-stone-800">
                <span>Total amount paid:</span>
                <span className="font-mono text-base text-[#FF3B7A] font-black">${order.total.toFixed(2)}</span>
              </div>
            </div>

            {/* Packaging and Card specs */}
            <div className="bg-[#FFF9FB]/60 p-4 rounded-2xl space-y-2 text-[11px] border border-pink-50/60">
              <span className="text-[9px] uppercase tracking-widest font-black text-[#FF3B7A] block mb-1">Envelope Details</span>
              <p className="font-bold text-stone-700">Gilded Wax Seal Letter:</p>
              <p className="italic text-stone-500 text-[10px]">
                {order.customerInfo.giftRibbon} package wrapping. Verified by confectionery quality check.
              </p>
              <p className="pt-2.5 font-bold text-stone-700">Auspicious Slot Delivery address:</p>
              <p className="text-stone-500 leading-relaxed font-semibold text-[10px]">
                {order.customerInfo.address}
              </p>
            </div>

            {/* Virtual color flower trigger */}
            {currentStageIndex === TRACKING_STAGES.length - 1 && (
              <button
                onClick={() => {
                  setShowCelebration(true);
                  setTimeout(() => setShowCelebration(false), 2500);
                }}
                className="w-full py-3 bg-[#FF3B7A] hover:bg-[#E02D67] text-white font-black rounded-full text-xs flex items-center justify-center gap-1.5 shadow-lg shadow-pink-200 transition-transform hover:scale-105 cursor-pointer uppercase tracking-wider"
              >
                <PartyPopper className="h-4 w-4" />
                Burst Virtual Rangoli Flower
              </button>
            )}

          </div>

        </div>

      </div>

    </div>
  );
}
