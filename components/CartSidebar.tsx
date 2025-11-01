
import React from 'react';
import { CartItem, Product } from '../types';

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onRemoveFromCart: (productId: number) => void;
  onAddToCart: (product: Product) => void;
  onClearCart: () => void;
}

const PlusIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clipRule="evenodd" />
    </svg>
);
const MinusIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M5 10a1 1 0 011-1h8a1 1 0 110 2H6a1 1 0 01-1-1z" clipRule="evenodd" />
    </svg>
);


const CartSidebar: React.FC<CartSidebarProps> = ({ isOpen, onClose, cartItems, onRemoveFromCart, onAddToCart, onClearCart }) => {
  const subtotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

  return (
    <>
      <div 
        className={`fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />
      <div 
        className={`fixed top-0 right-0 h-full w-full max-w-sm bg-white shadow-xl z-50 transform transition-transform duration-300 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="flex flex-col h-full">
          <div className="p-6 flex justify-between items-center border-b">
            <h2 className="text-2xl font-serif font-bold">Your Cart</h2>
            <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-100">&times;</button>
          </div>

          {cartItems.length === 0 ? (
            <div className="flex-grow flex flex-col justify-center items-center text-center p-6">
              <p className="text-gray-500">Your cart is empty.</p>
              <button onClick={onClose} className="mt-4 px-6 py-2 bg-pink-600 text-white font-semibold rounded-full hover:bg-pink-700">
                Continue Shopping
              </button>
            </div>
          ) : (
            <div className="flex-grow overflow-y-auto p-6">
              <ul className="space-y-4">
                {cartItems.map(item => (
                  <li key={item.id} className="flex items-center space-x-4">
                    <img src={item.imageUrl} alt={item.name} className="w-16 h-16 object-cover rounded-md" />
                    <div className="flex-grow">
                      <h3 className="font-semibold text-md">{item.name}</h3>
                      <p className="text-gray-500 text-sm">${item.price.toFixed(2)}</p>
                    </div>
                    <div className="flex items-center border rounded-full">
                       <button onClick={() => onRemoveFromCart(item.id)} className="p-2 text-gray-600 hover:bg-gray-100 rounded-l-full"><MinusIcon /></button>
                       <span className="px-3 text-sm font-semibold">{item.quantity}</span>
                       <button onClick={() => onAddToCart(item)} className="p-2 text-gray-600 hover:bg-gray-100 rounded-r-full"><PlusIcon /></button>
                    </div>
                    <p className="font-semibold w-16 text-right">${(item.price * item.quantity).toFixed(2)}</p>
                  </li>
                ))}
              </ul>
              <button onClick={onClearCart} className="text-sm text-red-500 hover:underline mt-4">Clear Cart</button>
            </div>
          )}

          {cartItems.length > 0 && (
            <div className="p-6 border-t bg-gray-50">
              <div className="flex justify-between items-center mb-4">
                <span className="text-lg font-semibold">Subtotal</span>
                <span className="text-xl font-bold">${subtotal.toFixed(2)}</span>
              </div>
              <button className="w-full py-3 bg-gray-900 text-white font-bold rounded-full hover:bg-gray-800 transition-colors">
                Proceed to Checkout
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default CartSidebar;
