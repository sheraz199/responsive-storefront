import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext';

const CartSidebar = () => {
  const { isCartOpen, setIsCartOpen, cartItems, updateQuantity, removeFromCart, totalPrice } = useCart();

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Dark Blurred Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-zinc-900/40 backdrop-blur-sm z-50"
          />

          {/* Sliding Sidebar Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', bounce: 0, duration: 0.4 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl z-50 flex flex-col"
          >
            {/* Cart Header */}
            <div className="px-6 py-4 border-b border-zinc-100 flex justify-between items-center">
              <h2 className="text-lg font-semibold text-zinc-900">Your Cart</h2>
              <button onClick={() => setIsCartOpen(false)} className="p-2 text-zinc-400 hover:text-zinc-900 focus:outline-none">
                 <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {cartItems.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-zinc-400 space-y-4">
                  <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
                  <p>Your cart is empty.</p>
                </div>
              ) : (
                cartItems.map((item) => (
                  <div key={item.id} className="flex gap-4">
                    {/* Product Image */}
                    <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-lg bg-zinc-100" />
                    
                    {/* Product Details & Controls */}
                    <div className="flex-1 flex flex-col justify-center">
                      <h3 className="text-sm font-medium text-zinc-900 line-clamp-1">{item.name}</h3>
                      <p className="text-sm text-zinc-500 mb-2">${item.price.toFixed(2)}</p>
                      
                      <div className="flex items-center gap-4">
                        {/* Quantity Increment/Decrement */}
                        <div className="flex items-center border border-zinc-200 rounded-md">
                          <button onClick={() => updateQuantity(item.id, -1)} className="px-2.5 py-1 text-zinc-500 hover:text-zinc-900">-</button>
                          <span className="text-xs font-medium px-2 min-w-[20px] text-center">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.id, 1)} className="px-2.5 py-1 text-zinc-500 hover:text-zinc-900">+</button>
                        </div>
                        {/* Remove Button */}
                        <button onClick={() => removeFromCart(item.id)} className="text-xs text-red-500 font-medium hover:text-red-700 underline underline-offset-2">
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Cart Footer / Checkout */}
            {cartItems.length > 0 && (
              <div className="border-t border-zinc-100 p-6 bg-zinc-50">
                <div className="flex justify-between text-base font-semibold text-zinc-900 mb-4">
                  <span>Subtotal</span>
                  <span>${totalPrice.toFixed(2)}</span>
                </div>
                <p className="text-xs text-zinc-500 mb-4">Shipping and taxes calculated at checkout.</p>
                <button className="w-full bg-zinc-900 text-white font-medium py-3.5 rounded-full hover:bg-zinc-800 transition-colors shadow-lg shadow-zinc-900/20">
                  Checkout
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartSidebar;