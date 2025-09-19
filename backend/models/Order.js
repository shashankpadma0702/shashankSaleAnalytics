import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
  date: Date,
  region: String,
  productId: mongoose.Schema.Types.ObjectId,
  customerId: mongoose.Schema.Types.ObjectId,
  amount: Number,
});

export default mongoose.model('Order', orderSchema);
