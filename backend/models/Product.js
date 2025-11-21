import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  name: String,
  category: String,
  unit: String,
  basePrice: Number,
  image: String,
});

export default mongoose.model('Product', productSchema);