import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  category: {
    type: String,
    enum: ['cakes', 'pastries', 'gifts', 'custom-cakes'],
    required: true
  },
  description: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  // Bakery specific fields
  flavor: [{
    type: String,
    enum: ['vanilla', 'chocolate', 'strawberry', 'red-velvet', 'lemon', 'carrot', 'matcha']
  }],
  weight: {
    type: String,
    enum: ['0.5kg', '1kg', '1.5kg', '2kg', '3kg']
  },
  dietaryInfo: [{
    type: String,
    enum: ['vegetarian', 'eggless', 'gluten-free', 'sugar-free', 'vegan']
  }],
  occasion: [{
    type: String,
    enum: ['birthday', 'wedding', 'anniversary', 'eid', 'graduation', 'custom']
  }],
  images: [{
    url: String,
    publicId: String
  }],
  videoUrl: String,
  videoType: {
    type: String,
    enum: ['youtube', 'instagram', 'direct'],
    default: 'youtube'
  },
  inStock: {
    type: Boolean,
    default: true
  },
  preparationTime: {
    type: Number,
    default: 24
  },
  ratings: {
    type: Number,
    default: 0
  },
  numReviews: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

export default mongoose.model('Product', productSchema);