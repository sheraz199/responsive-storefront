import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Newsletter = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Trigger the popup 2.5 seconds after the component mounts
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setIsSubmitted(true);
      // Automatically close the modal 3 seconds after they subscribe
      setTimeout(() => setIsOpen(false), 3000);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          
          {/* Dark Blurred Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="absolute inset-0 bg-zinc-900/60 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-lg bg-zinc-900 rounded-3xl p-8 md:p-12 text-center overflow-hidden shadow-2xl z-10"
          >
            {/* Close 'X' Button */}
            <button 
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 text-zinc-500 hover:text-white transition-colors z-20 p-2"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Subtle Background Glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-zinc-800/50 rounded-full blur-[100px] pointer-events-none"></div>

            <div className="relative z-10">
              {isSubmitted ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center space-y-4 py-4"
                >
                  <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center text-white mb-2">
                    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                  </div>
                  <h3 className="text-2xl font-bold text-white tracking-tight">You're on the list.</h3>
                  <p className="text-zinc-400 text-sm">
                    Check your inbox for your 10% discount code.
                  </p>
                </motion.div>
              ) : (
                <>
                  <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight mb-3">
                    Unlock <span className="text-zinc-400">10% Off</span>
                  </h2>
                  <p className="text-zinc-400 text-sm md:text-base mb-8">
                    Join our inner circle to get 10% off your first order, plus early access to new product drops.
                  </p>
                  
                  <form onSubmit={handleSubmit} className="flex flex-col gap-3 w-full">
                    <input 
                      type="email" 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email address" 
                      required
                      className="w-full bg-white/10 border border-zinc-700 text-white placeholder:text-zinc-500 px-5 py-3.5 rounded-xl focus:outline-none focus:border-white focus:ring-1 focus:ring-white text-sm transition-colors"
                    />
                    <button 
                      type="submit" 
                      className="w-full bg-white text-zinc-900 font-bold py-3.5 px-8 rounded-xl hover:bg-zinc-200 transition-colors shadow-lg shadow-white/10"
                    >
                      Get Code
                    </button>
                  </form>
                  <p className="text-[10px] text-zinc-500 mt-4">
                    By subscribing, you agree to our Terms of Service.
                  </p>
                </>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default Newsletter;