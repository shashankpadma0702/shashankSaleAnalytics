import mongoose from 'mongoose';

const customerSchema = new mongoose.Schema({
  name: String,
  type: String,
  region: String,
});

export default mongoose.model('Customer', customerSchema);
