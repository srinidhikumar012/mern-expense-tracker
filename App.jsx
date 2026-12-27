import { useEffect, useState } from 'react';
import { api } from './api.js';

const categories = ['Food', 'Travel', 'Bills', 'Study', 'Other'];
const blank = { title: '', amount: '', category: 'Food', date: '' };
const money = n => n.toLocaleString('en-IN', { style: 'currency', currency: 'INR' });

export default function App() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(blank);
  const [filter, setFilter] = useState('All');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => { api().then(setItems).catch(e => setError(e.message)); }, []);

  const field = name => ({ value: form[name], onChange: e => setForm({ ...form, [name]: e.target.value }) });

  async function add(e) {
    e.preventDefault();
    setBusy(true); setError('');
    try {
      await api('', { method: 'POST', body: JSON.stringify({ ...form, amount: Number(form.amount) }) });
      setItems(await api());
      setForm(blank);
    } catch (err) { setError(err.message); }
    setBusy(false);
  }

  async function remove(id) {
    setError('');
    try {
      await api('/' + id, { method: 'DELETE' });
      setItems(list => list.filter(x => x._id !== id));
    } catch (err) { setError(err.message); }
  }

  const shown = items.filter(x => filter === 'All' || x.category === filter);
  const total = shown.reduce((sum, x) => sum + x.amount, 0);

  return (
    <main>
      <h1>Expense Tracker</h1>
      <form onSubmit={add}>
        <input placeholder="What did you spend on?" required maxLength="60" {...field('title')} />
        <input type="number" placeholder="Amount" required min="0.01" step="0.01" {...field('amount')} />
        <select aria-label="Category" {...field('category')}>{categories.map(c => <option key={c}>{c}</option>)}</select>
        <input type="date" aria-label="Date" {...field('date')} />
        <button disabled={busy}>{busy ? 'Adding…' : 'Add expense'}</button>
      </form>
      {error && <p role="alert">{error}</p>}
      <header>
        <select aria-label="Filter" value={filter} onChange={e => setFilter(e.target.value)}>
          {['All', ...categories].map(c => <option key={c}>{c}</option>)}
        </select>
        <strong>{money(total)}</strong>
      </header>
      {shown.length === 0 && <p>No expenses here yet. Add one above.</p>}
      <ul>{shown.map(x => (
        <li key={x._id}>
          <span>{x.title}<small>{x.category}, {new Date(x.date).toLocaleDateString('en-IN')}</small></span>
          <b>{money(x.amount)}</b>
          <button onClick={() => remove(x._id)}>Delete</button>
        </li>
      ))}</ul>
    </main>
  );
}
