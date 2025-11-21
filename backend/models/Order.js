import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  items: [{
    product: String,
    shop: String,
    price: Number,
    unit: String,
    quantity: Number
  }],
  product: String, // For single orders
  shop: String, // For single orders
  price: Number, // For single orders
  unit: String, // For single orders
  total: Number,
  timestamp: { type: Date, default: Date.now },
  status: { type: String, default: 'confirmed' },
  type: { type: String, default: 'single' } // 'single' or 'bulk'
});

export default mongoose.model('Order', orderSchema);