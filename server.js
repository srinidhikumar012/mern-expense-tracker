import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import expenses from './routes/expenses.js';

const app = express();
app.use(cors(), express.json());
app.use('/api/expenses', expenses);

app.use((err, req, res, next) => {
  const bad = ['ValidationError', 'CastError'].includes(err.name) || err.status === 400;
  if (!bad) console.error(err);
  res.status(bad ? 400 : 500).json({ message: bad ? err.message : 'Server error' });
});

const port = process.env.PORT || 5000;
mongoose.connect(process.env.MONGO_URI)
  .then(() => app.listen(port, () => console.log(`API on port ${port}`)))
  .catch(err => { console.error('Database connection failed:', err.message); process.exit(1); });
