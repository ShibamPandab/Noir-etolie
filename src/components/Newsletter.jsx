import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Check, Loader2 } from "lucide-react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // idle, loading, success, error

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;

    setStatus("loading");

    // Simulate premium API call
    setTimeout(() => {
      setStatus("success");
      setEmail("");
    }, 2000);
  };

  return (
    <section className="py-24 bg-[#050505] px-6 md:px-12 border-t border-gold/5 overflow-hidden relative">
      {/* Background radial gold glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gold/5 rounded-full filter blur-[150px] pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10 glass-dark p-12 md:p-20 text-center rounded-sm border border-gold/15 shadow-2xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-8"
        >
          <div className="space-y-3">
            <span className="text-gold text-xs uppercase tracking-[0.4em] font-sans font-semibold">
              The Club
            </span>
            <h2 className="text-3xl md:text-5xl font-serif text-ivory tracking-wide uppercase">
              Join The Inner Circle
            </h2>
            <p className="text-ivory/60 text-xs md:text-sm font-sans tracking-widest max-w-md mx-auto uppercase mt-4 leading-relaxed">
              Subscribe to unlock private runway viewings, early access to archival capsules, and bespoke styling insights.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="max-w-md mx-auto relative mt-8">
            <div className="flex flex-col sm:flex-row gap-4 items-stretch">
              <input
                type="email"
                required
                disabled={status === "loading" || status === "success"}
                placeholder="ENTER YOUR EMAIL ADDRESS"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 bg-noir/70 border border-gold/20 text-ivory placeholder-ivory/30 text-xs font-sans tracking-widest px-6 py-4.5 focus:outline-none focus:border-gold transition-colors duration-300 rounded-sm disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={status === "loading" || status === "success"}
                className="bg-gold text-noir text-xs font-sans font-bold uppercase tracking-[0.2em] px-8 py-4.5 hover:bg-gold-light transition-all duration-300 flex items-center justify-center space-x-2 shine-sweep rounded-sm disabled:opacity-75"
              >
                {status === "loading" ? (
                  <Loader2 size={16} className="animate-spin" />
                ) : status === "success" ? (
                  <Check size={16} />
                ) : (
                  <>
                    <span>Subscribe</span>
                    <ArrowRight size={14} />
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Feedback message */}
          <AnimatePresence>
            {status === "success" && (
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="text-gold text-xs font-sans tracking-widest uppercase mt-4"
              >
                Welcome to the inner circle. Your invitation is on its way.
              </motion.p>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
