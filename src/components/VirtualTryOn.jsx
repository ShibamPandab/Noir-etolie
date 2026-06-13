import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Upload, Sparkles, AlertCircle, RefreshCw } from "lucide-react";

const tryOnItems = [
  {
    id: "blazer",
    name: "L'Éclipse Blazer",
    previewImage: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=500&auto=format&fit=crop",
    resultImage: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=500&auto=format&fit=crop", // Model A with blazer feel
  },
  {
    id: "gown",
    name: "Liquid Silk Gown",
    previewImage: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=500&auto=format&fit=crop",
    resultImage: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?q=80&w=500&auto=format&fit=crop", // Model A wearing gown
  },
  {
    id: "trench",
    name: "Obsidian Trench",
    previewImage: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?q=80&w=500&auto=format&fit=crop",
    resultImage: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=500&auto=format&fit=crop", // Model B wearing trench
  },
];

const models = [
  {
    id: "modelA",
    name: "Model Vivienne",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=500&auto=format&fit=crop",
  },
  {
    id: "modelB",
    name: "Model Marcus",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=500&auto=format&fit=crop",
  },
];

export default function VirtualTryOn() {
  const [selectedModel, setSelectedModel] = useState(models[0]);
  const [selectedItem, setSelectedItem] = useState(tryOnItems[0]);
  const [isScanning, setIsScanning] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [customPhoto, setCustomPhoto] = useState(null);
  const fileInputRef = useRef(null);

  const triggerScan = () => {
    setIsScanning(true);
    setShowResult(false);
    
    // Simulate premium AI processing
    setTimeout(() => {
      setIsScanning(false);
      setShowResult(true);
    }, 2500);
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setCustomPhoto(event.target.result);
        setShowResult(false);
      };
      reader.readAsDataURL(file);
    }
  };

  const resetTryOn = () => {
    setCustomPhoto(null);
    setShowResult(false);
    setIsScanning(false);
  };

  return (
    <section id="try-on" className="py-24 bg-[#050505] px-6 md:px-12 border-t border-b border-gold/5 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16 space-y-4">
          <span className="text-gold text-xs uppercase tracking-[0.3em] font-sans font-semibold">
            Atelier Labs
          </span>
          <h2 className="text-3xl md:text-5xl font-serif text-ivory tracking-wide">
            Virtual Try-On
          </h2>
          <p className="text-ivory/60 text-xs font-sans uppercase tracking-widest max-w-md mt-2">
            Experience our haute couture pieces on yourself or our studio models using experimental neural rendering.
          </p>
        </div>

        {/* Dynamic Studio Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Controls - Left Panel */}
          <div className="lg:col-span-5 space-y-8 text-left">
            
            {/* Step 1: Select Model/Upload */}
            <div className="space-y-4">
              <span className="text-xs uppercase tracking-widest font-sans font-bold text-gold flex items-center space-x-2">
                <span>01. Prepare Portrait</span>
              </span>
              <div className="grid grid-cols-3 gap-3">
                {models.map((model) => (
                  <button
                    key={model.id}
                    onClick={() => {
                      setSelectedModel(model);
                      setCustomPhoto(null);
                      setShowResult(false);
                    }}
                    className={`relative border aspect-square overflow-hidden rounded-sm transition-all duration-300 ${
                      selectedModel.id === model.id && !customPhoto
                        ? "border-gold scale-102"
                        : "border-gold/15 grayscale hover:grayscale-0 hover:border-gold/40"
                    }`}
                  >
                    <img src={model.image} alt={model.name} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-noir/80 to-transparent flex items-end justify-center p-1.5">
                      <span className="text-[8px] font-sans text-ivory/70 uppercase tracking-widest">
                        {model.name.split(" ")[1]}
                      </span>
                    </div>
                  </button>
                ))}

                {/* Custom Upload Button */}
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className={`border border-dashed aspect-square flex flex-col items-center justify-center rounded-sm transition-all duration-300 ${
                    customPhoto ? "border-gold" : "border-gold/20 hover:border-gold/50 hover:bg-gold/[0.02]"
                  }`}
                >
                  <Upload size={18} className="text-gold mb-1" />
                  <span className="text-[8px] font-sans text-gold uppercase tracking-widest text-center px-1">
                    {customPhoto ? "Replace" : "Upload File"}
                  </span>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handlePhotoUpload}
                  />
                </button>
              </div>
            </div>

            {/* Step 2: Select Garment */}
            <div className="space-y-4">
              <span className="text-xs uppercase tracking-widest font-sans font-bold text-gold">
                02. Select Garment
              </span>
              <div className="grid grid-cols-3 gap-3">
                {tryOnItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setSelectedItem(item);
                      setShowResult(false);
                    }}
                    className={`relative border aspect-[3/4] overflow-hidden rounded-sm transition-all duration-300 ${
                      selectedItem.id === item.id
                        ? "border-gold scale-102"
                        : "border-gold/15 hover:border-gold/40"
                    }`}
                  >
                    <img src={item.previewImage} alt={item.name} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-noir/85 to-transparent flex items-end justify-center p-2 text-center">
                      <span className="text-[9px] font-sans text-ivory uppercase tracking-widest">
                        {item.name}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Run AI render */}
            <div className="space-y-4 pt-4">
              <div className="flex gap-4">
                <button
                  onClick={triggerScan}
                  disabled={isScanning}
                  className="flex-1 py-4 bg-gold text-noir text-xs uppercase tracking-widest font-sans font-bold flex items-center justify-center space-x-2 shine-sweep rounded-sm shadow-lg disabled:opacity-50"
                >
                  <Sparkles size={14} />
                  <span>See Your Style</span>
                </button>

                {(customPhoto || showResult) && (
                  <button
                    onClick={resetTryOn}
                    className="px-4 border border-gold/20 text-gold hover:border-gold transition-colors duration-300 flex items-center justify-center rounded-sm"
                    title="Reset AI trial"
                  >
                    <RefreshCw size={14} className={isScanning ? "animate-spin" : ""} />
                  </button>
                )}
              </div>
              <div className="flex items-start space-x-2 text-[10px] text-ivory/40 font-sans tracking-wide">
                <AlertCircle size={12} className="text-gold flex-shrink-0 mt-0.5" />
                <p>Experimental visual overlay. Real textures, lighting, and drape dynamics will match our physical standard.</p>
              </div>
            </div>

          </div>

          {/* Interactive Screen - Right Panel */}
          <div className="lg:col-span-7 flex justify-center">
            <div className="relative w-full max-w-[450px] aspect-[3/4] bg-[#0c0c0c] border border-gold/10 p-3 rounded-sm shadow-2xl overflow-hidden">
              
              {/* Outer frame glow */}
              <div className="absolute inset-0 border border-gold/5 pointer-events-none" />

              {/* Digital hud overlays */}
              <div className="absolute top-6 left-6 z-30 text-[9px] font-mono text-gold/60 tracking-wider">
                SYS_ON: NE_TRYON_V2.6 <br />
                RESOL: NEURAL_RE_1024
              </div>
              <div className="absolute top-6 right-6 z-30 text-[9px] font-mono text-gold/60 tracking-wider text-right">
                FRAME: {isScanning ? "RENDERING..." : showResult ? "ACTIVE_FIT" : "READY"} <br />
                STABLE_LAT: 99.4%
              </div>

              {/* Main Photo Canvas */}
              <div className="w-full h-full relative overflow-hidden bg-noir border border-gold/5 flex items-center justify-center">
                <AnimatePresence mode="wait">
                  {isScanning ? (
                    <motion.div
                      key="scanning-state"
                      initial={{ opacity: 0.8 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 flex items-center justify-center z-20"
                    >
                      {/* Image under process (slightly blurred/darkened) */}
                      <img
                        src={customPhoto || selectedModel.image}
                        alt="Scanning model"
                        className="w-full h-full object-cover filter blur-[2px] brightness-[0.5]"
                      />
                      {/* Loading spinner */}
                      <div className="absolute flex flex-col items-center space-y-4">
                        <div className="w-10 h-10 border-2 border-gold border-t-transparent rounded-full animate-spin" />
                        <span className="text-[10px] font-mono text-gold uppercase tracking-[0.2em]">
                          Generating Neural Fit...
                        </span>
                      </div>
                    </motion.div>
                  ) : showResult ? (
                    <motion.div
                      key="result-state"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 z-10"
                    >
                      <img
                        src={customPhoto ? selectedItem.previewImage : selectedItem.resultImage}
                        alt="AI Fit Result"
                        className="w-full h-full object-cover filter brightness-[0.9] contrast-[1.05]"
                      />
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-noir/80 to-transparent p-6 text-center z-20">
                        <span className="text-[9px] font-mono text-gold uppercase tracking-widest">
                          Fit Render Verified
                        </span>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="base-state"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0"
                    >
                      <img
                        src={customPhoto || selectedModel.image}
                        alt="Base model"
                        className="w-full h-full object-cover filter brightness-[0.7]"
                      />
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Laser scan line overlay when active */}
                {isScanning && (
                  <motion.div
                    initial={{ top: "0%" }}
                    animate={{ top: "100%" }}
                    transition={{
                      repeat: Infinity,
                      repeatType: "reverse",
                      duration: 1.2,
                      ease: "easeInOut",
                    }}
                    className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-gold to-transparent shadow-[0_0_12px_var(--color-gold)] z-35"
                  />
                )}
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
