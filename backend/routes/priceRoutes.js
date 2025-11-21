import express from 'express';
import Price from '../models/Price.js';

const router = express.Router();

// Get all prices
router.get('/', async (req, res) => {
  try {
    const prices = await Price.find().populate('productId').populate('shopId');
    res.json(prices);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get prices by product
router.get('/product/:productId', async (req, res) => {
  try {
    const prices = await Price.find({ productId: req.params.productId })
      .populate('productId')
      .populate('shopId');
    res.json(prices);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get prices by shop
router.get('/shop/:shopId', async (req, res) => {
  try {
    const prices = await Price.find({ shopId: req.params.shopId })
      .populate('productId')
      .populate('shopId');
    res.json(prices);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;