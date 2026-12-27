import mongoose from 'mongoose';

const schema = new mongoose.Schema({
  title: { type: String, required: [true, 'Title is required'], trim: true, maxlength: 60 },
  amount: { type: Number, required: [true, 'Amount is required'], min: [0.01, 'Amount must be above 0'] },
  category: { type: String, enum: ['Food', 'Travel', 'Bills', 'Study', 'Other'], default: 'Other' },
  date: { type: Date, default: Date.now }
}, { timestamps: true });

export default mongoose.model('Expense', schema);
