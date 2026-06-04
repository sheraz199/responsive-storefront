import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const { totalItems, setIsCartOpen } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <>
      <nav className="bg-white/80 backdrop-blur-md border-b border-zinc-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          
          {/* Mobile Hamburger Button */}
          <button 
            onClick={() => setIsMobileMenuOpen(true)}
            className="md:hidden p-2 -ml-2 text-zinc-600 hover:text-zinc-900 focus:outline-none"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          {/* Brand Logo */}
          <div className="text-xl md:text-2xl font-bold tracking-tighter text-zinc-900 cursor-pointer text-center flex-1 md:text-left md:flex-none">
            Premium<span className="text-zinc-400 font-light">Store</span>
          </div>

          {/* Desktop Links (Hidden on Mobile) */}
          <div className="hidden md:flex items-center space-x-8 absolute left-1/2 -translate-x-1/2">
            <a href="#" className="text-sm font-medium text-zinc-500 hover:text-zinc-900 transition-colors">Shop</a>
            <a href="#" className="text-sm font-medium text-zinc-500 hover:text-zinc-900 transition-colors">Collections</a>
            <a href="#" className="text-sm font-medium text-zinc-500 hover:text-zinc-900 transition-colors">About</a>
          </div>

          {/* Dynamic Cart Button */}
          <button
            onClick={() => setIsCartOpen(true)}
            className="relative p-2 -mr-2 md:mr-0 text-zinc-600 hover:text-zinc-900 transition-colors focus:outline-none"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            {totalItems > 0 && (
              <span className="absolute top-0 right-0 bg-zinc-900 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center translate-x-1 -translate-y-1">
                {totalItems}
              </span>
            )}
          </button>
          
        </div>
      </nav>

      {/* Full-Screen Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-50 bg-white flex flex-col pt-20 px-6 md:hidden"
          >
            <button 
              onClick={() => setIsMobileMenuOpen(false)}
              className="absolute top-5 right-5 p-2 text-zinc-400 hover:text-zinc-900"
            >
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            
            <div className="flex flex-col space-y-6 mt-10">
              <a href="#" className="text-4xl font-bold tracking-tighter text-zinc-900">Shop</a>
              <a href="#" className="text-4xl font-bold tracking-tighter text-zinc-900">Collections</a>
              <a href="#" className="text-4xl font-bold tracking-tighter text-zinc-900">About</a>
              <a href="#" className="text-4xl font-bold tracking-tighter text-zinc-900">Contact</a>
            </div>
            
            <div className="mt-auto pb-12">
              <p className="text-sm font-medium text-zinc-500 mb-4">Follow Us</p>
              <div className="flex space-x-6">
                <a href="#" className="text-zinc-900 font-semibold">Instagram</a>
                <a href="#" className="text-zinc-900 font-semibold">Twitter</a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;