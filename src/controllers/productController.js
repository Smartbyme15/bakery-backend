import Product from '../models/Product.js';
import cloudinary from '../config/cloudinary.js';

export const getProducts = async (req, res) => {
  try {
    const { category, search, sort, flavor, occasion, minPrice, maxPrice } = req.query;
    let query = {};
    
    if (category) query.category = category;
    if (flavor) query.flavor = { $in: [flavor] };
    if (occasion) query.occasion = { $in: [occasion] };
    if (search) {
      query.name = { $regex: search, $options: 'i' };
    }
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }
    
    let products = Product.find(query);
    
    if (sort === 'price-asc') products = products.sort('price');
    if (sort === 'price-desc') products = products.sort('-price');
    if (sort === 'rating') products = products.sort('-ratings');
    if (sort === 'newest') products = products.sort('-createdAt');
    
    const allProducts = await products;
    res.json(allProducts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createProduct = async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    
    // Delete images from cloudinary
    for (const image of product.images) {
      await cloudinary.uploader.destroy(image.publicId);
    }
    
    await product.deleteOne();
    res.json({ message: 'Product removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};