import mongoose from 'mongoose';

const shopSchema = new mongoose.Schema({
  name: String,
  location: String,
  delivery: Boolean,
  rating: Number,
  contact: String,
});

export default mongoose.model('Shop', shopSchema);