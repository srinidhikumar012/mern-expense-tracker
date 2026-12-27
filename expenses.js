import { Router } from 'express';
import Expense from '../models/Expense.js';

const router = Router();
// Passes async errors to the error handler
const wrap = fn => (req, res, next) => fn(req, res).catch(next);

router.get('/', wrap(async (req, res) => {
  res.json(await Expense.find().sort({ date: -1 }));
}));

router.post('/', wrap(async (req, res) => {
  const { title, amount, category, date } = req.body ?? {};
  res.status(201).json(await Expense.create({ title, amount, category, date: date || undefined }));
}));

router.delete('/:id', wrap(async (req, res) => {
  const found = await Expense.findByIdAndDelete(req.params.id);
  if (!found) return res.status(404).json({ message: 'Expense not found' });
  res.status(204).end();
}));

export default router;
