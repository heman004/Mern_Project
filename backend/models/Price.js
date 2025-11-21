import mongoose from 'mongoose';

const priceSchema = new mongoose.Schema({
  productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
  shopId: { type: mongoose.Schema.Types.ObjectId, ref: 'Shop' },
  price: Number,
  availability: Boolean,
  timestamp: { type: Date, default: Date.now }
});

export default mongoose.model('Price', priceSchema);