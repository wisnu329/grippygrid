import React, { useState } from 'react';
import { ShoppingCart, Check } from 'lucide-react';
import { products, cartUtils } from '../data/mock';
import { toast } from 'sonner';

const Products = () => {
  const [addedProducts, setAddedProducts] = useState({});

  const handleAddToCart = (product) => {
    cartUtils.addToCart(product);
    setAddedProducts(prev => ({ ...prev, [product.id]: true }));
    
    // Dispatch custom event for cart update
    window.dispatchEvent(new Event('cartUpdated'));
    
    toast.success(`${product.name} added to cart!`, {
      duration: 2000,
    });

    // Reset button after 2 seconds
    setTimeout(() => {
      setAddedProducts(prev => ({ ...prev, [product.id]: false }));
    }, 2000);
  };

  return (
    <section id="products" className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <span className="text-racing-yellow font-bold tracking-widest text-sm uppercase">Our Collection</span>
          </div>
          <h2 className="section-title mb-6">
            RACE-READY<br />
            <span className="text-racing-yellow">PROTECTION</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Hand-crafted phone cases inspired by legendary racing moments.
            Each design tells a story of speed, grip, and victory.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <div 
              key={product.id}
              className="product-card group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Product Image */}
              <div className="relative overflow-hidden bg-asphalt-gray aspect-square mb-4">
                <img 
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60"></div>
                
                {/* Series Badge */}
                <div className="absolute top-4 left-4 bg-racing-yellow text-black px-3 py-1 text-xs font-bold tracking-wider">
                  {product.series}
                </div>

                {/* Stock Badge */}
                <div className={`absolute top-4 right-4 px-3 py-1 text-xs font-bold tracking-wider ${
                  product.stock === 'In Stock' ? 'bg-green-500 text-white' : 'bg-red-500 text-white'
                }`}>
                  {product.stock}
                </div>
              </div>

              {/* Product Info */}
              <div className="space-y-3">
                <h3 className="text-xl font-bold text-white tracking-wide">{product.name}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{product.description}</p>

                {/* Features */}
                <ul className="space-y-1">
                  {product.features.slice(0, 2).map((feature, idx) => (
                    <li key={idx} className="text-xs text-gray-500 flex items-center">
                      <div className="w-1 h-1 bg-racing-yellow rounded-full mr-2"></div>
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Price & CTA */}
                <div className="flex items-center justify-between pt-4 border-t border-asphalt-gray">
                  <div className="text-2xl font-bold text-white">
                    ${product.price}
                  </div>
                  <button 
                    onClick={() => handleAddToCart(product)}
                    className={`product-cta ${addedProducts[product.id] ? 'added' : ''}`}
                  >
                    {addedProducts[product.id] ? (
                      <>
                        <Check size={18} />
                        <span>ADDED</span>
                      </>
                    ) : (
                      <>
                        <ShoppingCart size={18} />
                        <span>ADD</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-gray-400 mb-6">Can't decide? Contact us for personalized recommendations.</p>
          <button className="secondary-cta">
            GET HELP CHOOSING
          </button>
        </div>
      </div>
    </section>
  );
};

export default Products;
