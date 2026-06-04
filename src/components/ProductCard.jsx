import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <motion.div 
      variants={{
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
      }}
      className="group flex flex-col relative h-full"
    >
      <div className="relative aspect-square overflow-hidden bg-zinc-100 rounded-xl sm:rounded-2xl mb-3 sm:mb-4">
        {product.badge && (
          <span className="absolute top-2 left-2 sm:top-4 sm:left-4 z-10 bg-zinc-900 text-white text-[8px] sm:text-[10px] font-bold uppercase tracking-wider px-2 py-1 sm:px-3 sm:py-1.5 rounded-full">
            {product.badge}
          </span>
        )}
        
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
        />

        <div className="absolute inset-x-0 bottom-0 p-4 opacity-0 translate-y-4 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 hidden sm:block">
          <button 
            onClick={() => addToCart(product)}
            className="w-full bg-white/90 backdrop-blur-md text-zinc-900 font-semibold py-3 rounded-xl shadow-lg hover:bg-white hover:shadow-xl transition-all"
          >
            Quick Add
          </button>
        </div>
      </div>

      <div className="flex flex-col flex-1">
        {/* Adjusted text sizing and wrapping for tight mobile columns */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-1">
          <h3 className="text-xs sm:text-base font-semibold text-zinc-900 line-clamp-1">{product.name}</h3>
          <span className="text-xs sm:text-base font-medium text-zinc-900 mt-0.5 sm:mt-0 sm:ml-2">${product.price.toFixed(2)}</span>
        </div>
        <p className="text-[10px] sm:text-sm text-zinc-500 mb-3 sm:mb-4 line-clamp-2">{product.description}</p>
        
        {/* Adjusted mobile button padding and text size */}
        <button 
          onClick={() => addToCart(product)}
          className="mt-auto sm:hidden w-full border border-zinc-200 text-zinc-900 font-medium py-2 rounded-lg text-xs hover:bg-zinc-50 transition-colors"
        >
          Add to Cart
        </button>
      </div>
    </motion.div>
  );
};

export default ProductCard;