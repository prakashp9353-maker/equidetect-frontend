import { useState, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Activity, Scan, ChevronRight, Camera, ArrowUpRight } from "lucide-react";

// ─── Animation Variants ───────────────────────────────────────────────────────
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.7, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] },
  }),
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: (i = 0) => ({
    opacity: 1,
    transition: { duration: 0.6, delay: i * 0.1 },
  }),
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.88 },
  visible: (i = 0) => ({
    opacity: 1, scale: 1,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
  }),
};

// ─── Floating Orb Background ──────────────────────────────────────────────────
const FloatingOrbs = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    <div
      className="absolute rounded-full blur-3xl opacity-20 animate-pulse"
      style={{
        width: 600, height: 600, top: "-10%", left: "-15%",
        background: "radial-gradient(circle, #00d4aa 0%, #007bff 100%)",
        animationDuration: "6s",
      }}
    />
    <div
      className="absolute rounded-full blur-3xl opacity-15"
      style={{
        width: 500, height: 500, top: "30%", right: "-10%",
        background: "radial-gradient(circle, #6366f1 0%, #0ea5e9 100%)",
        animation: "pulse 8s ease-in-out infinite alternate",
      }}
    />
    <div
      className="absolute rounded-full blur-3xl opacity-10"
      style={{
        width: 400, height: 400, bottom: "10%", left: "30%",
        background: "radial-gradient(circle, #10b981 0%, #3b82f6 100%)",
        animation: "pulse 10s ease-in-out infinite alternate-reverse",
      }}
    />
  </div>
);

// ─── Grid Pattern ─────────────────────────────────────────────────────────────
const GridPattern = () => (
  <div
    className="absolute inset-0 pointer-events-none opacity-[0.04]"
    style={{
      backgroundImage: "linear-gradient(#00d4aa 1px, transparent 1px), linear-gradient(90deg, #00d4aa 1px, transparent 1px)",
      backgroundSize: "60px 60px",
    }}
  />
);

// ─── Live Detection Demo Component ────────────────────────────────────────────
const LiveDemo = ({ scanning, progress, result, selectedMedia, onUploadClick }) => {
  return (
    <div className="relative rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-sm overflow-hidden">
      {/* Scanning Line Animation */}
      {scanning && (
        <motion.div
          className="absolute left-0 right-0 h-0.5 z-20"
          style={{ background: "linear-gradient(90deg, transparent, #00d4aa, transparent)" }}
          animate={{ top: ["0%", "100%"] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
        />
      )}

      <div className="p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
          <span className="text-teal-400 text-sm font-mono font-medium">LIVE ANALYSIS ENGINE</span>
        </div>

        {/* Media / Cow Display Area */}
        <div className="relative h-48 rounded-2xl bg-slate-900/60 border border-white/5 mb-6 flex items-center justify-center overflow-hidden">
          
          {selectedMedia ? (
            // Display Uploaded Image or Video
            selectedMedia.type === "video" ? (
              <video src={selectedMedia.url} autoPlay loop muted className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-luminosity" />
            ) : (
              <img src={selectedMedia.url} alt="Uploaded animal" className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-luminosity" />
            )
          ) : (
            // Default SVG Cow Placeholder
            <div className="absolute inset-0 flex items-center justify-center opacity-20">
              <svg viewBox="0 0 200 120" width="200" height="120" fill="none">
                <ellipse cx="100" cy="70" rx="65" ry="30" fill="#00d4aa" />
                <ellipse cx="155" cy="55" rx="25" ry="18" fill="#00d4aa" />
                <line x1="55" y1="95" x2="50" y2="115" stroke="#00d4aa" strokeWidth="6" strokeLinecap="round" />
                <line x1="75" y1="98" x2="72" y2="118" stroke="#00d4aa" strokeWidth="6" strokeLinecap="round" />
                <line x1="125" y1="98" x2="122" y2="118" stroke="#00d4aa" strokeWidth="6" strokeLinecap="round" />
                <line x1="145" y1="95" x2="148" y2="115" stroke="#f59e0b" strokeWidth="8" strokeLinecap="round" />
                <circle cx="170" cy="52" r="5" fill="#1e293b" />
                <path d="M155 40 L160 30 L165 40" stroke="#00d4aa" strokeWidth="3" fill="none" />
                <path d="M175 60 C185 62 190 70 185 75" stroke="#00d4aa" strokeWidth="4" strokeLinecap="round" fill="none" />
              </svg>
            </div>
          )}

          {/* Loading Spinner overlay */}
          {scanning && (
            <div className="absolute inset-0 flex items-center justify-center bg-slate-900/40 z-10">
              <div className="text-center">
                <div className="w-16 h-16 rounded-full border-2 border-teal-400/30 border-t-teal-400 animate-spin mx-auto mb-3" />
                <div className="text-teal-400 text-sm font-mono font-bold bg-slate-900/80 px-3 py-1 rounded-full">{progress}% Analyzed</div>
              </div>
            </div>
          )}

          {/* Results Overlay */}
          {result && !scanning && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="absolute inset-0 flex items-center justify-center bg-slate-900/80 z-10"
            >
              <div className="text-center">
                <div className="text-5xl font-bold font-display mb-2 drop-shadow-md" style={{ color: result.color }}>
                  {result.label}
                </div>
                <div className="text-white font-medium text-sm">{result.limb} Detected</div>
              </div>
            </motion.div>
          )}

          {/* Prompt to upload when empty */}
          {!scanning && !result && !selectedMedia && (
            <div className="text-center text-slate-500 relative z-10 cursor-pointer" onClick={onUploadClick}>
              <Camera size={32} className="mx-auto mb-2 opacity-50" />
              <div className="text-sm">Click below to upload media</div>
            </div>
          )}
        </div>

        {/* Results Cards */}
        {result && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-3 gap-3 mb-6">
            {[
              { label: "Lameness Score", value: result.score + "/5", color: result.color },
              { label: "AI Confidence", value: result.confidence + "%", color: "#00d4aa" },
              { label: "Limb Affected", value: result.limb.split(" ")[0], color: "#6366f1" },
            ].map((item, i) => (
              <div key={i} className="rounded-xl bg-white/5 border border-white/10 p-3 text-center">
                <div className="font-bold text-lg font-display" style={{ color: item.color }}>{item.value}</div>
                <div className="text-slate-500 text-xs mt-1">{item.label}</div>
              </div>
            ))}
          </motion.div>
        )}

        {/* Interactive Button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          onClick={onUploadClick}
          disabled={scanning}
          className="w-full py-3.5 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all duration-300 shadow-lg"
          style={{
            background: scanning ? "rgba(255,255,255,0.05)" : "linear-gradient(135deg, #00d4aa 0%, #0ea5e9 100%)",
            color: scanning ? "#64748b" : "white",
          }}
        >
          {scanning ? (
            <>
              <div className="w-4 h-4 rounded-full border-2 border-slate-600 border-t-slate-400 animate-spin" />
              Analyzing gait patterns...
            </>
          ) : (
            <>
              <Scan size={16} /> {result ? "Run Another Analysis" : "Upload & Run Analysis"}
            </>
          )}
        </motion.button>
      </div>
    </div>
  );
};

// ─── Main Component ───────────────────────────────────────────────────────────
export default function Home() {
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 0.3], [0, -60]);

  // ─── Global State for Upload & Analysis ───
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState(null);
  const [progress, setProgress] = useState(0);
  const [selectedMedia, setSelectedMedia] = useState(null);
  const fileInputRef = useRef(null);

  // Trigger hidden file input
  const handleUploadClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  // Handle file selection
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      const type = file.type.startsWith("video/") ? "video" : "image";
      setSelectedMedia({ url, type });
      startScan(); // Auto-start the analysis when file is picked
    }
  };

  // Fake AI Scan Logic
  const startScan = () => {
    setScanning(true);
    setResult(null);
    setProgress(0);
    
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          setScanning(false);
          setResult({
            score: 2.1,
            label: "Mild Lameness",
            confidence: 94,
            limb: "Left Forelimb",
            color: "#f59e0b",
          });
          return 100;
        }
        return p + 4;
      });
    }, 60);
  };

  return (
    <div
      className="min-h-screen text-white overflow-x-hidden rounded-3xl mt-4"
      style={{
        background: "linear-gradient(135deg, #020817 0%, #0a1628 50%, #020c1b 100%)",
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=Syne:wght@600;700;800&display=swap');
        .font-display { font-family: 'Syne', sans-serif; }
        @keyframes float { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-12px); } }
        .float { animation: float 5s ease-in-out infinite; }
        .gradient-text {
          background: linear-gradient(135deg, #00d4aa 0%, #0ea5e9 60%, #6366f1 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
      `}</style>

      {/* Hidden File Input */}
      <input 
        type="file" 
        hidden 
        ref={fileInputRef} 
        accept="image/*,video/*" 
        onChange={handleFileChange} 
      />

      {/* ── Hero Section ─────────────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center pt-8 pb-20 px-6">
        <FloatingOrbs />
        <GridPattern />

        <div className="relative max-w-7xl mx-auto w-full">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            
            {/* Left Side: Text and Buttons */}
            <motion.div style={{ y: heroY }}>
              <motion.div variants={fadeIn} initial="hidden" animate="visible" className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-teal-400/30 bg-teal-400/10 text-teal-400 text-sm font-medium mb-8">
                <div className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse" />
                AI-Powered Veterinary Diagnostics
                <ArrowUpRight size={13} />
              </motion.div>

              <motion.h1 variants={fadeUp} custom={0} initial="hidden" animate="visible" className="text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.05] mb-6 font-display">
                Detect Animal <span className="gradient-text">Lameness</span> with AI Precision
              </motion.h1>

              <motion.p variants={fadeUp} custom={1} initial="hidden" animate="visible" className="text-lg text-slate-400 leading-relaxed mb-10 max-w-lg">
                Upload a video or image of your animal's gait. Our advanced computer vision model instantly analyzes movement patterns to detect signs of lameness.
              </motion.p>

              <motion.div variants={fadeUp} custom={2} initial="hidden" animate="visible" className="flex flex-wrap gap-4 mb-12">
                <motion.button
                  onClick={handleUploadClick}
                  whileHover={{ scale: 1.04, boxShadow: "0 20px 40px rgba(0,212,170,0.25)" }}
                  whileTap={{ scale: 0.96 }}
                  className="flex items-center gap-2.5 px-8 py-4 rounded-2xl text-white font-semibold text-sm cursor-pointer shadow-lg"
                  style={{ background: "linear-gradient(135deg, #00d4aa 0%, #0ea5e9 100%)" }}
                >
                  Start Analysis
                  <ChevronRight size={16} />
                </motion.button>
              </motion.div>
            </motion.div>

            {/* Right Side: Live Demo linked to state */}
            <motion.div variants={scaleIn} initial="hidden" animate="visible" className="float">
              <LiveDemo 
                scanning={scanning}
                progress={progress}
                result={result}
                selectedMedia={selectedMedia}
                onUploadClick={handleUploadClick}
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Footer ────────────────────────────────────────────────────────────── */}
      <footer className="px-6 py-8 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-teal-400 to-blue-500 flex items-center justify-center">
              <Activity size={13} className="text-white" />
            </div>
            <span className="font-bold text-white font-display">
              Equi<span className="text-teal-400">Detect</span>
            </span>
          </div>
          <div className="text-slate-600 text-sm">
            © 2026 EquiDetect System
          </div>
        </div>
      </footer>
    </div>
  );
}