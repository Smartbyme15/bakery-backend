import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  items: [{
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
      required: true
    },
    name: String,
    quantity: {
      type: Number,
      required: true,
      min: 1
    },
    price: Number,
    // Customization fields for bakery
    customMessage: String,
    selectedFlavor: String,
    selectedWeight: String,
    dietaryPreference: String,
    occasionType: String
  }],
  totalAmount: {
    type: Number,
    required: true
  },
  deliveryDetails: {
    recipientName: String,
    deliveryAddress: {
      street: String,
      city: String,
      postalCode: String
    },
    deliveryDate: {
      type: Date,
      required: true
    },
    deliveryTime: {
      type: String,
      enum: ['morning', 'afternoon', 'evening']
    },
    specialInstructions: String,
    giftWrap: {
      type: Boolean,
      default: false
    }
  },
  paymentMethod: {
    type: String,
    enum: ['cod', 'card', 'online'],
    default: 'cod'
  },
  orderStatus: {
    type: String,
    enum: ['pending', 'confirmed', 'baking', 'ready', 'out-for-delivery', 'delivered', 'cancelled'],
    default: 'pending'
  },
  paymentStatus: {
    type: String,
    enum: ['pending', 'paid', 'failed'],
    default: 'pending'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model('Order', orderSchema);