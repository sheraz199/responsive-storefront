import { motion } from 'framer-motion';
import { products } from '../data/products';
import ProductCard from './ProductCard';

const ProductGrid = () => {
  return (
    <section className="py-12 md:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 md:mb-12">
        <div className="max-w-2xl">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-zinc-900 mb-2 md:mb-4">
            Curated Essentials
          </h2>
          <p className="text-zinc-500 text-sm md:text-lg">
            A minimalist collection of premium gear designed to elevate your daily workflow.
          </p>
        </div>
        <div className="mt-4 md:mt-0">
          <button className="text-sm font-medium text-zinc-900 border-b border-zinc-900 pb-0.5 md:pb-1 hover:text-zinc-500 hover:border-zinc-500 transition-colors">
            Shop All Products &rarr;
          </button>
        </div>
      </div>

      {/* FIXED: grid-cols-2 for mobile, grid-cols-3 for tablet/desktop, adjusted gaps */}
      <motion.div 
        variants={{
          hidden: { opacity: 0 },
          show: { opacity: 1, transition: { staggerChildren: 0.1 } }
        }}
        initial="hidden"
        animate="show"
        className="grid grid-cols-2 md:grid-cols-3 gap-x-3 gap-y-8 sm:gap-x-6 sm:gap-y-12"
      >
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </motion.div>
    </section>
  );
};

export default ProductGrid;