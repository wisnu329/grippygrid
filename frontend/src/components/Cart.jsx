import React, { useState, useEffect } from 'react';
import { X, Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { cartUtils } from '../data/mock';
import { toast } from 'sonner';

const Cart = ({ isOpen, onClose }) => {
  const [cartItems, setCartItems] = useState([]);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    if (isOpen) {
      loadCart();
    }
  }, [isOpen]);

  useEffect(() => {
    const handleCartUpdate = () => {
      loadCart();
    };
    
    window.addEventListener('cartUpdated', handleCartUpdate);
    return () => window.removeEventListener('cartUpdated', handleCartUpdate);
  }, []);

  const loadCart = () => {
    const items = cartUtils.getCart();
    setCartItems(items);
    setTotal(cartUtils.getCartTotal());
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) return;
    cartUtils.updateQuantity(productId, newQuantity);
    loadCart();
    window.dispatchEvent(new Event('cartUpdated'));
  };

  const removeItem = (productId, productName) => {
    cartUtils.removeFromCart(productId);
    loadCart();
    window.dispatchEvent(new Event('cartUpdated'));
    toast.success(`${productName} removed from cart`);
  };

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      toast.error('Your cart is empty');
      return;
    }
    toast.success('Checkout coming soon! This is a demo.');
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
        onClick={onClose}
      ></div>

      {/* Cart Panel */}
      <div className="fixed right-0 top-0 h-full w-full md:w-[480px] bg-black border-l border-asphalt-gray z-50 cart-slide-in">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-asphalt-gray">
          <div className="flex items-center space-x-3">
            <ShoppingBag className="text-racing-yellow" size={24} />
            <h2 className="text-2xl font-bold text-white">YOUR CART</h2>
          </div>
          <button 
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-white transition-colors duration-200"
          >
            <X size={24} />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-6 h-[calc(100vh-180px)]">
          {cartItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <ShoppingBag size={64} className="text-gray-600 mb-4" />
              <p className="text-gray-400 text-lg mb-2">Your cart is empty</p>
              <p className="text-gray-500 text-sm">Add some racing cases to get started!</p>
            </div>
          ) : (
            <div className="space-y-4">
              {cartItems.map((item) => (
                <div key={item.id} className="cart-item">
                  <img 
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 object-cover"
                  />
                  
                  <div className="flex-1">
                    <h3 className="font-bold text-white mb-1">{item.name}</h3>
                    <p className="text-sm text-gray-400 mb-2">{item.series}</p>
                    <p className="text-racing-yellow font-bold">${item.price}</p>
                  </div>

                  <div className="flex flex-col items-end space-y-2">
                    {/* Quantity Controls */}
                    <div className="flex items-center space-x-2 bg-asphalt-gray rounded-lg">
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-2 text-gray-400 hover:text-white transition-colors duration-200"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="text-white font-bold w-8 text-center">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-2 text-gray-400 hover:text-white transition-colors duration-200"
                      >
                        <Plus size={14} />
                      </button>
                    </div>

                    {/* Remove Button */}
                    <button 
                      onClick={() => removeItem(item.id, item.name)}
                      className="text-red-500 hover:text-red-400 transition-colors duration-200"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="absolute bottom-0 left-0 right-0 bg-asphalt-gray border-t border-racing-yellow/20 p-6">
          <div className="flex items-center justify-between mb-4">
            <span className="text-gray-400 uppercase tracking-wide text-sm">Total</span>
            <span className="text-3xl font-bold text-white">${total.toFixed(2)}</span>
          </div>
          <button 
            onClick={handleCheckout}
            className="w-full racing-cta group"
          >
            <span className="relative z-10">CHECKOUT</span>
            <div className="racing-cta-bg"></div>
          </button>
        </div>
      </div>
    </>
  );
};

export default Cart;
