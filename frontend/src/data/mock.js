// Mock data for GrippyGrid

export const products = [
  {
    id: 1,
    name: "POLE POSITION",
    series: "GP-01",
    description: "Carbon fiber weave pattern with racing yellow accents. Built for champions.",
    price: 49.99,
    features: ["MagSafe Compatible", "Military-Grade Drop Protection", "Carbon Fiber Texture", "Racing Yellow Accents"],
    image: "https://images.unsplash.com/photo-1684667084014-aa6916a3f00d?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzd8MHwxfHNlYXJjaHwxfHxjYXJib24lMjBmaWJlcnxlbnwwfHx8fDE3NzAxMTY1MDl8MA&ixlib=rb-4.1.0&q=85",
    stock: "In Stock",
    category: "Signature"
  },
  {
    id: 2,
    name: "PIT STOP",
    series: "GP-02",
    description: "Aggressive grip pattern inspired by F1 pit crew gloves. Never drop again.",
    price: 44.99,
    features: ["Enhanced Grip Technology", "Shock Absorption", "Wireless Charging", "Pit Crew Design"],
    image: "https://images.unsplash.com/photo-1728423462868-e547319fda21?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzd8MHwxfHNlYXJjaHwyfHxjYXJib24lMjBmaWJlcnxlbnwwfHx8fDE3NzAxMTY1MDl8MA&ixlib=rb-4.1.0&q=85",
    stock: "In Stock",
    category: "Signature"
  },
  {
    id: 3,
    name: "GRID START",
    series: "GP-03",
    description: "Bold racing stripe design. Classic motorsport heritage meets modern protection.",
    price: 39.99,
    features: ["Racing Stripe Design", "Slim Profile", "Button Protection", "Easy Grip Sides"],
    image: "https://images.unsplash.com/photo-1602248145578-9e5bc50c77b3?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzd8MHwxfHNlYXJjaHwzfHxjYXJib24lMjBmaWJlcnxlbnwwfHx8fDE3NzAxMTY1MDl8MA&ixlib=rb-4.1.0&q=85",
    stock: "In Stock",
    category: "Classic"
  },
  {
    id: 4,
    name: "CHECKERED FLAG",
    series: "GP-04",
    description: "Limited edition victory design. For winners only.",
    price: 54.99,
    features: ["Limited Edition", "Premium Materials", "MagSafe Compatible", "Checkered Pattern"],
    image: "https://images.unsplash.com/photo-1741906029327-eccf067da789?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1MDZ8MHwxfHNlYXJjaHwzfHxncmlwJTIwdGV4dHVyZXxlbnwwfHx8fDE3NzAxMTY1MTV8MA&ixlib=rb-4.1.0&q=85",
    stock: "Low Stock",
    category: "Limited"
  }
];

export const whyGrippyGrid = [
  {
    icon: "Grip",
    title: "RACE-GRADE GRIP",
    description: "Inspired by F1 steering wheels and MotoGP handlebars. Our textured surface provides unmatched grip in all conditions."
  },
  {
    icon: "Shield",
    title: "DROP PROTECTION",
    description: "Military-grade shock absorption tested at racing speeds. Your phone survives the hardest impacts."
  },
  {
    icon: "Flag",
    title: "MOTORSPORT DNA",
    description: "Every design detail drawn from racing culture. Carbon fiber patterns, racing stripes, pit crew aesthetics."
  },
  {
    icon: "Zap",
    title: "MAGSAFE READY",
    description: "Fast charging like a pit stop. Compatible with all MagSafe accessories for seamless performance."
  }
];

export const logoElements = [
  {
    element: "Phone Case Outline",
    meaning: "PROTECTION & PRODUCT FOCUS",
    description: "The foundation - what we do best"
  },
  {
    element: "Letter 'G'",
    meaning: "GRIPPYGRID IDENTITY",
    description: "Strong, bold, unmistakable brand presence"
  },
  {
    element: "Clenched Fist",
    meaning: "GRIP • POWER • CONFIDENCE",
    description: "The grip that never lets go"
  },
  {
    element: "Upward Tire Track",
    meaning: "SPEED • AMBITION • RACING DNA",
    description: "Always moving forward, always racing"
  }
];

export const communityImages = [
  "https://images.unsplash.com/photo-1579987323085-529f1a806810",
  "https://images.unsplash.com/photo-1543061647-e034089f6a2b",
  "https://images.unsplash.com/photo-1652218389738-7a7c639d89e2",
  "https://images.unsplash.com/photo-1594121645044-99fdeb12412e",
  "https://images.unsplash.com/photo-1688391646622-c0d8ac7181a2"
];

export const testimonials = [
  {
    name: "Marcus R.",
    role: "F1 Enthusiast",
    quote: "Finally a phone case that matches my racing passion. The grip is insane!",
    rating: 5
  },
  {
    name: "Sofia L.",
    role: "MotoGP Fan",
    quote: "Love the carbon fiber design. Dropped my phone twice - not a scratch.",
    rating: 5
  },
  {
    name: "Jake M.",
    role: "Track Day Regular",
    quote: "Best phone case I've owned. The motorsport details are on point.",
    rating: 5
  }
];

// Cart functionality (stored in localStorage)
export const cartUtils = {
  getCart: () => {
    const cart = localStorage.getItem('grippygrid_cart');
    return cart ? JSON.parse(cart) : [];
  },
  
  addToCart: (product) => {
    const cart = cartUtils.getCart();
    const existing = cart.find(item => item.id === product.id);
    
    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }
    
    localStorage.setItem('grippygrid_cart', JSON.stringify(cart));
    return cart;
  },
  
  removeFromCart: (productId) => {
    let cart = cartUtils.getCart();
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('grippygrid_cart', JSON.stringify(cart));
    return cart;
  },
  
  updateQuantity: (productId, quantity) => {
    const cart = cartUtils.getCart();
    const item = cart.find(item => item.id === productId);
    
    if (item) {
      item.quantity = quantity;
      if (item.quantity <= 0) {
        return cartUtils.removeFromCart(productId);
      }
    }
    
    localStorage.setItem('grippygrid_cart', JSON.stringify(cart));
    return cart;
  },
  
  clearCart: () => {
    localStorage.removeItem('grippygrid_cart');
    return [];
  },
  
  getCartTotal: () => {
    const cart = cartUtils.getCart();
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  },
  
  getCartCount: () => {
    const cart = cartUtils.getCart();
    return cart.reduce((count, item) => count + item.quantity, 0);
  }
};
