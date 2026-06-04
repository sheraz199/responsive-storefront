const Footer = () => {
  return (
    <footer className="border-t border-zinc-200 bg-white pt-12 pb-8 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center text-center md:text-left gap-6 md:gap-0">
        
        {/* Brand */}
        <div className="text-xl md:text-2xl font-bold tracking-tighter text-zinc-900">
          Premium<span className="text-zinc-400 font-light">Store</span>
        </div>
        
        {/* Links */}
        <div className="flex space-x-6 text-sm font-medium text-zinc-500 justify-center">
          <a href="#" className="hover:text-zinc-900 transition-colors">Instagram</a>
          <a href="#" className="hover:text-zinc-900 transition-colors">Twitter</a>
          <a href="#" className="hover:text-zinc-900 transition-colors">Contact</a>
        </div>
        
        {/* Copyright */}
        <p className="text-xs sm:text-sm text-zinc-400">
          © 2026 PremiumStore. All rights reserved.
        </p>
        
      </div>
    </footer>
  );
};

export default Footer;