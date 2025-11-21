import Price from '../models/Price.js';

export const getPrices = async (req, res) => {
  try {
    const prices = await Price.find()
      .populate('productId')
      .populate('shopId')
      .sort({ timestamp: -1 });
    
    const formattedPrices = prices.map(price => ({
      id: price._id,
      productId: price.productId?._id,
      shopId: price.shopId?._id,
      name: price.productId?.name,
      category: price.productId?.category,
      price: price.price,
      unit: price.productId?.unit,
      image: price.productId?.image,
      availability: price.availability,
      shop: {
        name: price.shopId?.name,
        location: price.shopId?.location,
        delivery: price.shopId?.delivery,
        rating: price.shopId?.rating,
        contact: price.shopId?.contact
      }
    }));
    
    res.json(formattedPrices);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};