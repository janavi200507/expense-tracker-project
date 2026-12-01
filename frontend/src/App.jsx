import { useEffect, useMemo, useState } from 'react';
import axios from 'axios';
import {
  Wallet, Plus, Pencil, Trash2, TrendingUp, ReceiptText,
  Utensils, House, Clapperboard, CircleEllipsis, X, Search
} from 'lucide-react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/expenses';
const categories = ['Food', 'Bills', 'Entertainment', 'Other'];

const categoryIcons = {
  Food: Utensils,
  Bills: House,
  Entertainment: Clapperboard,
  Other: CircleEllipsis
};

const emptyForm = {
  title: '',
  amount: '',
  category: 'Food',
  date: new Date().toISOString().slice(0, 10)
};

function App() {
  const [expenses, setExpenses] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchExpenses = async () => {
    try {
      setError('');
      const response = await axios.get(API_URL);
      setExpenses(response.data);
    } catch (err) {
      setError(err.response?.data?.error || 'Unable to load expenses. Check that the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  const filteredExpenses = useMemo(() => {
    return expenses.filter(item => {
      const matchesCategory = filter === 'All' || item.category === filter;
      const matchesSearch = item.title.toLowerCase().includes(search.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [expenses, filter, search]);

  const totalAmount = filteredExpenses.reduce((sum, item) => sum + Number(item.amount), 0);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!form.title.trim() || !form.amount || Number(form.amount) <= 0) {
      setError('Enter a title and an amount greater than zero.');
      return;
    }

    const payload = {
      ...form,
      title: form.title.trim(),
      amount: Number(form.amount)
    };

    try {
      setError('');
      if (editingId) {
        await axios.put(`${API_URL}/${editingId}`, payload);
      } else {
        await axios.post(API_URL, payload);
      }
      setForm(emptyForm);
      setEditingId(null);
      await fetchExpenses();
    } catch (err) {
      setError(err.response?.data?.error || 'Could not save this expense.');
    }
  };

  const handleEdit = (item) => {
    setEditingId(item._id);
    setForm({
      title: item.title,
      amount: String(item.amount),
      category: item.category,
      date: new Date(item.date).toISOString().slice(0, 10)
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setForm(emptyForm);
    setError('');
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this expense?')) return;
    try {
      setError('');
      await axios.delete(`${API_URL}/${id}`);
      await fetchExpenses();
    } catch (err) {
      setError(err.response?.data?.error || 'Could not delete this expense.');
    }
  };

  const formatMoney = amount => new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2
  }).format(amount);

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="/">
          <span className="brand-icon"><Wallet size={21} /></span>
          <span>pocket<span className="brand-light">wise</span></span>
        </a>
        <span className="topbar-note">PERSONAL FINANCE</span>
      </header>

      <section className="welcome">
        <div>
          <p className="eyebrow">YOUR MONEY, IN ONE PLACE</p>
          <h1>Expense tracker</h1>
          <p className="subheading">A clearer view of where your money goes.</p>
        </div>
        <div className="welcome-icon"><ReceiptText size={30} /></div>
      </section>

      {error && <div className="alert" role="alert">{error}</div>}

      <section className="summary-card">
        <div className="summary-top">
          <span className="summary-label">TOTAL SPENDING</span>
          <span className="summary-icon"><TrendingUp size={19} /></span>
        </div>
        <div className="summary-amount">{formatMoney(totalAmount)}</div>
        <p className="summary-foot">Based on {filteredExpenses.length} displayed {filteredExpenses.length === 1 ? 'transaction' : 'transactions'}</p>
      </section>

      <section className="content-grid">
        <section className="panel form-panel">
          <div className="panel-heading">
            <div>
              <p className="eyebrow">RECORD A TRANSACTION</p>
              <h2>{editingId ? 'Edit expense' : 'Add an expense'}</h2>
            </div>
            <span className="heading-icon"><Plus size={20} /></span>
          </div>

          <form onSubmit={handleSubmit} className="expense-form">
            <label>
              Expense title
              <input
                type="text"
                placeholder="e.g. Weekly groceries"
                value={form.title}
                onChange={event => setForm({ ...form, title: event.target.value })}
                maxLength="100"
                required
              />
            </label>

            <label>
              Amount (₹)
              <input
                type="number"
                placeholder="0.00"
                min="0.01"
                step="0.01"
                value={form.amount}
                onChange={event => setForm({ ...form, amount: event.target.value })}
                required
              />
            </label>

            <div className="form-row">
              <label>
                Category
                <select value={form.category} onChange={event => setForm({ ...form, category: event.target.value })}>
                  {categories.map(category => <option key={category}>{category}</option>)}
                </select>
              </label>
              <label>
                Date
                <input type="date" value={form.date} onChange={event => setForm({ ...form, date: event.target.value })} required />
              </label>
            </div>

            <button className="primary-button" type="submit">
              <Plus size={18} /> {editingId ? 'Save changes' : 'Add expense'}
            </button>
            {editingId && (
              <button className="cancel-button" type="button" onClick={cancelEdit}>
                <X size={16} /> Cancel editing
              </button>
            )}
          </form>
        </section>

        <section className="panel list-panel">
          <div className="list-heading">
            <div>
              <p className="eyebrow">YOUR ACTIVITY</p>
              <h2>Transactions <span className="count">{filteredExpenses.length}</span></h2>
            </div>
          </div>

          <div className="tools-row">
            <div className="search-box">
              <Search size={17} />
              <input
                type="search"
                placeholder="Search expenses"
                value={search}
                onChange={event => setSearch(event.target.value)}
              />
            </div>
            <select className="filter-select" value={filter} onChange={event => setFilter(event.target.value)} aria-label="Filter by category">
              <option value="All">All categories</option>
              {categories.map(category => <option key={category}>{category}</option>)}
            </select>
          </div>

          {loading ? (
            <div className="empty-state">Loading your transactions...</div>
          ) : filteredExpenses.length === 0 ? (
            <div className="empty-state">
              <span className="empty-icon"><ReceiptText size={26} /></span>
              <h3>No transactions found</h3>
              <p>Add an expense or change your search and filter.</p>
            </div>
          ) : (
            <div className="transaction-list">
              {filteredExpenses.map(item => {
                const Icon = categoryIcons[item.category] || CircleEllipsis;
                return (
                  <article className="transaction" key={item._id}>
                    <span className={`transaction-icon ${item.category.toLowerCase()}`}><Icon size={19} /></span>
                    <div className="transaction-info">
                      <strong>{item.title}</strong>
                      <span>{item.category} · {new Date(item.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                    </div>
                    <div className="transaction-right">
                      <strong>{formatMoney(Number(item.amount))}</strong>
                      <div className="actions">
                        <button type="button" className="icon-button" onClick={() => handleEdit(item)} aria-label={`Edit ${item.title}`}><Pencil size={15} /></button>
                        <button type="button" className="icon-button delete-button" onClick={() => handleDelete(item._id)} aria-label={`Delete ${item.title}`}><Trash2 size={15} /></button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </section>

      <footer>Spend thoughtfully. Keep it simple. <span>·</span> Pocketwise Expense Tracker</footer>
    </main>
  );
}

export default App;
