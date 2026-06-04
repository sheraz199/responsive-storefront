import Navbar from './components/Navbar';
import CartSidebar from './components/CartSidebar';
import Hero from './components/Hero';
import ProductGrid from './components/ProductGrid';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen flex flex-col relative bg-white">
      {/* Global Modals & Nav */}
      <Navbar />
      <CartSidebar />
      
      {/* Main Page Flow */}
      <main className="flex-1">
        <Hero />
        <ProductGrid />
        <Newsletter />
      </main>

      {/* Modular Footer */}
      <Footer />
    </div>
  );
}

export default App;