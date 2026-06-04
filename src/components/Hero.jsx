import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section className="relative bg-zinc-50 overflow-hidden border-b border-zinc-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-20 lg:py-28 flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-8">
        
        {/* Left Side: Text & Call to Actions */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex-1 max-w-2xl text-center lg:text-left z-10 w-full"
        >
          <div className="inline-flex items-center space-x-2 bg-white border border-zinc-200 rounded-full px-3 py-1 sm:px-4 sm:py-1.5 mb-5 sm:mb-6 shadow-sm">
            <span className="flex h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-zinc-900 animate-pulse"></span>
            <span className="text-[10px] sm:text-xs font-semibold text-zinc-600 tracking-wider uppercase">New Collection 2026</span>
          </div>
          
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-zinc-900 tracking-tighter leading-[1.1] mb-4 sm:mb-6">
            Design your <br className="hidden md:block"/>
            <span className="text-zinc-400 font-light">perfect workflow.</span>
          </h1>
          
          <p className="text-base sm:text-lg md:text-xl text-zinc-500 mb-8 max-w-lg mx-auto lg:mx-0 leading-relaxed px-2 sm:px-0">
            Elevate your productivity with our curated collection of premium tech, audio, and minimalist desk accessories.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4 w-full sm:w-auto px-4 sm:px-0">
            <button className="w-full sm:w-auto bg-zinc-900 text-white font-semibold px-8 py-3.5 sm:py-4 rounded-xl sm:rounded-full hover:bg-zinc-800 transition-all shadow-xl shadow-zinc-900/20 hover:-translate-y-0.5">
              Shop the Collection
            </button>
            <button className="w-full sm:w-auto bg-white text-zinc-900 border border-zinc-200 font-semibold px-8 py-3.5 sm:py-4 rounded-xl sm:rounded-full hover:bg-zinc-50 transition-colors">
              View Lookbook
            </button>
          </div>
        </motion.div>

        {/* Right Side: Featured Lifestyle Image */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          className="flex-1 relative w-full h-[300px] sm:h-[400px] md:h-[500px] lg:h-[600px] mt-4 lg:mt-0"
        >
          <div className="absolute inset-0 rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl bg-zinc-200">
            <img 
              src="https://images.unsplash.com/photo-1593640408182-31c70c8268f5?q=80&w=1200&auto=format&fit=crop" 
              alt="Premium minimalist desk setup" 
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-zinc-900/10 to-transparent"></div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;