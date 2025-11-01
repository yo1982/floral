import React, { useState, useCallback } from 'react';
import { Product, CartItem } from './types';
import { PRODUCTS } from './constants';
import Header from './components/Header';
import ProductList from './components/ProductList';
import CartSidebar from './components/CartSidebar';
import AIGenerator from './components/AIGenerator';
import Dashboard from './components/Dashboard';

type View = 'shop' | 'dashboard';

const App: React.FC = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [view, setView] = useState<View>('shop');

  const addToCart = useCallback((product: Product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  }, []);

  const removeFromCart = useCallback((productId: number) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === productId);
      if (existingItem && existingItem.quantity > 1) {
        return prevCart.map((item) =>
          item.id === productId ? { ...item, quantity: item.quantity - 1 } : item
        );
      }
      return prevCart.filter((item) => item.id !== productId);
    });
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const toggleCart = useCallback(() => {
    setIsCartOpen((prev) => !prev);
  }, []);

  const navigateTo = (newView: View) => {
    setView(newView);
    window.scrollTo(0, 0);
  };

  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <div className="bg-stone-50 min-h-screen text-gray-800">
      <Header 
        cartItemCount={totalItems} 
        onCartClick={toggleCart} 
        onProfileClick={() => navigateTo(view === 'shop' ? 'dashboard' : 'shop')}
      />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {view === 'shop' && (
          <>
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight">Elegance in Full Bloom</h1>
              <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">Discover our exquisite collection of handcrafted floral arrangements and unique gifts for every occasion.</p>
            </div>
            
            <ProductList products={PRODUCTS} onAddToCart={addToCart} />

            <AIGenerator />
          </>
        )}
        
        {view === 'dashboard' && (
          <Dashboard onNavigateToShop={() => navigateTo('shop')} />
        )}
      </main>

      <CartSidebar 
        isOpen={isCartOpen} 
        onClose={toggleCart} 
        cartItems={cart} 
        onRemoveFromCart={removeFromCart} 
        onAddToCart={addToCart}
        onClearCart={clearCart} 
      />
    </div>
  );
};

export default App;
