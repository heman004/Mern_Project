export const shops = [
  {
    id: 1,
    name: "Green Valley Veggies",
    location: "Main Street",
    delivery: true,
    rating: 4.5,
    contact: "9876543210"
  },
  {
    id: 2,
    name: "Fresh Fruits Mart",
    location: "Market Road",
    delivery: true,
    rating: 4.2,
    contact: "9876543211"
  },
  {
    id: 3,
    name: "Organic Farm Store",
    location: "Gandhi Nagar",
    delivery: false,
    rating: 4.7,
    contact: "9876543212"
  },
  {
    id: 4,
    name: "Daily Vegetable Center",
    location: "Bus Stand",
    delivery: true,
    rating: 4.0,
    contact: "9876543213"
  },
  {
    id: 5,
    name: "City Fruits Hub",
    location: "City Center",
    delivery: true,
    rating: 4.3,
    contact: "9876543214"
  }
];

// Simple emoji-based solution
export const baseProducts = [
  // Vegetables
  { id: 1, name: "Tomato", category: "vegetable", unit: "kg", basePrice: 20, emoji: "🍅" },
  { id: 2, name: "Potato", category: "vegetable", unit: "kg", basePrice: 25, emoji: "🥔" },
  { id: 3, name: "Onion", category: "vegetable", unit: "kg", basePrice: 30, emoji: "🧅" },
  { id: 4, name: "Carrot", category: "vegetable", unit: "kg", basePrice: 40, emoji: "🥕" },
  { id: 5, name: "Cabbage", category: "vegetable", unit: "kg", basePrice: 15, emoji: "🥬" },
  { id: 6, name: "Cauliflower", category: "vegetable", unit: "kg", basePrice: 35, emoji: "🥦" },
  { id: 7, name: "Brinjal", category: "vegetable", unit: "kg", basePrice: 30, emoji: "🍆" },
  { id: 8, name: "Ladies Finger", category: "vegetable", unit: "kg", basePrice: 45, emoji: "🫛" },
  { id: 9, name: "Cucumber", category: "vegetable", unit: "kg", basePrice: 20, emoji: "🥒" },
  { id: 10, name: "Spinach", category: "vegetable", unit: "bunch", basePrice: 10, emoji: "🌿" },
  
  // Fruits
  { id: 26, name: "Apple", category: "fruit", unit: "kg", basePrice: 120, emoji: "🍎" },
  { id: 27, name: "Banana", category: "fruit", unit: "dozen", basePrice: 40, emoji: "🍌" },
  { id: 28, name: "Orange", category: "fruit", unit: "kg", basePrice: 80, emoji: "🍊" },
  { id: 29, name: "Mango", category: "fruit", unit: "kg", basePrice: 100, emoji: "🥭" },
  { id: 30, name: "Grapes", category: "fruit", unit: "kg", basePrice: 60, emoji: "🍇" },
  { id: 31, name: "Pomegranate", category: "fruit", unit: "kg", basePrice: 90, emoji: "🍐" },
  { id: 32, name: "Watermelon", category: "fruit", unit: "kg", basePrice: 25, emoji: "🍉" },
  { id: 33, name: "Muskmelon", category: "fruit", unit: "kg", basePrice: 30, emoji: "🍈" },
  { id: 34, name: "Papaya", category: "fruit", unit: "kg", basePrice: 35, emoji: "🍈" },
  { id: 35, name: "Pineapple", category: "fruit", unit: "piece", basePrice: 50, emoji: "🍍" },
];

// Generate product prices
export const generateProductPrices = () => {
  const productPrices = [];
  
  baseProducts.forEach(product => {
    shops.forEach(shop => {
      const seed = product.id * 100 + shop.id;
      const random = (Math.sin(seed) * 10000 - Math.floor(Math.sin(seed) * 10000));
      const variation = (random * 0.4) + 0.8;
      const price = Math.round(product.basePrice * variation);
      
      productPrices.push({
        id: `${product.id}-${shop.id}`,
        productId: product.id,
        shopId: shop.id,
        name: product.name,
        category: product.category,
        price: price,
        unit: product.unit,
        image: product.image,
        availability: Math.random() > 0.1
      });
    });
  });
  
  return productPrices;
};