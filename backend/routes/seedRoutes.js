import express from 'express';
import Product from '../models/Product.js';
import Shop from '../models/Shop.js';
import Price from '../models/Price.js';

const router = express.Router();

router.post('/', async (req, res) => {
  try {
    // Clear existing data
    await Product.deleteMany({});
    await Shop.deleteMany({});
    await Price.deleteMany({});

    // Add shops
    const shops = await Shop.insertMany([
      {
        name: "Green Valley Veggies",
        location: "Main Street",
        delivery: true,
        rating: 4.5,
        contact: "9876543210"
      },
      {
        name: "Fresh Fruits Mart",
        location: "Market Road",
        delivery: true,
        rating: 4.2,
        contact: "9876543211"
      },
      {
        name: "Organic Farm Store",
        location: "Gandhi Nagar",
        delivery: false,
        rating: 4.7,
        contact: "9876543212"
      },
      {
        name: "Daily Vegetable Center",
        location: "Bus Stand",
        delivery: true,
        rating: 4.0,
        contact: "9876543213"
      },
      {
        name: "City Fruits Hub",
        location: "City Center",
        delivery: true,
        rating: 4.3,
        contact: "9876543214"
      }
    ]);

    // Add products
    const products = await Product.insertMany([
      // Vegetables
      { name: "Tomato", category: "vegetable", unit: "kg", basePrice: 20, image: "https://images.unsplash.com/photo-1546470427-e212b7d31065?w=400&h=300&fit=crop" },
      { name: "Potato", category: "vegetable", unit: "kg", basePrice: 25, image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400&h=300&fit=crop" },
      { name: "Onion", category: "vegetable", unit: "kg", basePrice: 30, image: "https://images.unsplash.com/photo-1580201092671-c3c0a0c5bb2d?w=400&h=300&fit=crop" },
      { name: "Carrot", category: "vegetable", unit: "kg", basePrice: 40, image: "https://images.unsplash.com/photo-1445282768818-728615cc910a?w=400&h=300&fit=crop" },
      { name: "Cabbage", category: "vegetable", unit: "kg", basePrice: 15, image: "https://images.unsplash.com/photo-1594282486306-1bc5c0ed12af?w=400&h=300&fit=crop" },
      { name: "Cauliflower", category: "vegetable", unit: "kg", basePrice: 35, image: "https://images.unsplash.com/photo-1593618998160-e34014e6821a?w=400&h=300&fit=crop" },
      { name: "Brinjal", category: "vegetable", unit: "kg", basePrice: 30, image: "https://images.unsplash.com/photo-1594282486306-1bc5c0ed12af?w=400&h=300&fit=crop" },
      { name: "Ladies Finger", category: "vegetable", unit: "kg", basePrice: 45, image: "https://images.unsplash.com/photo-1594282486306-1bc5c0ed12af?w=400&h=300&fit=crop" },
      { name: "Cucumber", category: "vegetable", unit: "kg", basePrice: 20, image: "https://images.unsplash.com/photo-1562243061-204d6dda349f?w=400&h=300&fit=crop" },
      { name: "Spinach", category: "vegetable", unit: "bunch", basePrice: 10, image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400&h=300&fit=crop" },
      
      // Fruits
      { name: "Apple", category: "fruit", unit: "kg", basePrice: 120, image: "https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=400&h=300&fit=crop" },
      { name: "Banana", category: "fruit", unit: "dozen", basePrice: 40, image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400&h=300&fit=crop" },
      { name: "Orange", category: "fruit", unit: "kg", basePrice: 80, image: "https://images.unsplash.com/photo-1547514701-42782101795e?w=400&h=300&fit=crop" },
      { name: "Mango", category: "fruit", unit: "kg", basePrice: 100, image: "https://images.unsplash.com/photo-1553279768-865429fa0078?w=400&h=300&fit=crop" },
      { name: "Grapes", category: "fruit", unit: "kg", basePrice: 60, image: "https://images.unsplash.com/photo-1537640538966-79f369143f8f?w=400&h=300&fit=crop" },
      { name: "Pomegranate", category: "fruit", unit: "kg", basePrice: 90, image: "https://images.unsplash.com/photo-1592929932516-13d98c1ad55a?w=400&h=300&fit=crop" },
      { name: "Watermelon", category: "fruit", unit: "kg", basePrice: 25, image: "https://images.unsplash.com/photo-1586282391129-76a6df230234?w=400&h=300&fit=crop" },
      { name: "Muskmelon", category: "fruit", unit: "kg", basePrice: 30, image: "https://images.unsplash.com/photo-1571575173700-7c0bce7b18bd?w=400&h=300&fit=crop" },
      { name: "Papaya", category: "fruit", unit: "kg", basePrice: 35, image: "https://images.unsplash.com/photo-1618303992139-8beec4f89a8f?w=400&h=300&fit=crop" },
      { name: "Pineapple", category: "fruit", unit: "piece", basePrice: 50, image: "https://images.unsplash.com/photo-1550258987-190a2d41a8ba?w=400&h=300&fit=crop" },
    ]);

    // Generate initial prices
    const prices = [];
    products.forEach(product => {
      shops.forEach(shop => {
        const random = (Math.sin(product._id.toString().slice(-4) * 100 + shop._id.toString().slice(-4)) * 10000 - Math.floor(Math.sin(product._id.toString().slice(-4) * 100 + shop._id.toString().slice(-4)) * 10000));
        const variation = (random * 0.4) + 0.8;
        const price = Math.round(product.basePrice * variation);
        
        prices.push({
          productId: product._id,
          shopId: shop._id,
          price: price,
          availability: Math.random() > 0.1
        });
      });
    });

    await Price.insertMany(prices);
    res.json({ 
      message: 'Database seeded successfully',
      products: products.length,
      shops: shops.length,
      prices: prices.length
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;