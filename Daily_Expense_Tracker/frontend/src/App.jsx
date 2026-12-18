import { useEffect, useMemo, useState } from 'react';

const API = 'http://localhost:5000/api';

const emptyForm = {
  title: '',
  amount: '',
  category: 'Food',
  expense_date: new Date().toISOString().slice(0, 10),
  description: ''
};

function App() {
  const [expenses, setExpenses] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [filter, setFilter] = useState('All');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);

  async function loadExpenses() {
    try {
      const response = await fetch(`${API}/expenses`);
      if (!response.ok) throw new Error('Could not load expenses');
      const data = await response.json();
      setExpenses(data);
      setMessage('');
    } catch (error) {
      setMessage('Cannot connect to the backend. Make sure the backend and MySQL are running.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { loadExpenses(); }, []);

  const total = useMemo(
    () => expenses.reduce((sum, item) => sum + Number(item.amount), 0),
    [expenses]
  );

  const visibleExpenses = filter === 'All'
    ? expenses
    : expenses.filter(item => item.category === filter);

  function updateField(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const url = editingId
      ? `${API}/expenses/${editingId}`
      : `${API}/expenses`;
    try {
      const response = await fetch(url, {
        method: editingId ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || 'Request failed');
      setForm(emptyForm);
      setEditingId(null);
      setMessage(editingId ? 'Expense updated successfully.' : 'Expense added successfully.');
      await loadExpenses();
    } catch (error) {
      setMessage(error.message);
    }
  }

  function editExpense(item) {
    setEditingId(item.expense_id);
    setForm({
      title: item.title,
      amount: item.amount,
      category: item.category,
      expense_date: String(item.expense_date).slice(0, 10),
      description: item.description || ''
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function deleteExpense(id) {
    if (!window.confirm('Delete this expense?')) return;
    try {
      const response = await fetch(`${API}/expenses/${id}`, { method: 'DELETE' });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || 'Delete failed');
      setMessage('Expense deleted successfully.');
      await loadExpenses();
    } catch (error) {
      setMessage(error.message);
    }
  }

  function cancelEdit() {
    setEditingId(null);
    setForm(emptyForm);
  }

  return (
    <main className="page">
      <header className="top">
        <div>
          <p className="eyebrow">PERSONAL FINANCE</p>
          <h1>Daily Expense Tracker</h1>
          <p className="subtitle">Keep track of where your money goes.</p>
        </div>
        <div className="date-chip">{new Date().toLocaleDateString('en-IN', {
          day: '2-digit', month: 'short', year: 'numeric'
        })}</div>
      </header>

      <section className="summary">
        <div className="summary-card">
          <span className="summary-label">Total expenses</span>
          <strong>₹{total.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</strong>
          <small>Across all saved records</small>
        </div>
        <div className="summary-card">
          <span className="summary-label">Number of entries</span>
          <strong>{expenses.length}</strong>
          <small>Expenses recorded</small>
        </div>
      </section>

      {message && <div className="message" role="status">{message}</div>}

      <section className="panel">
        <div className="section-heading">
          <div>
            <p className="eyebrow">RECORD AN EXPENSE</p>
            <h2>{editingId ? 'Edit expense' : 'Add a new expense'}</h2>
          </div>
        </div>
        <form onSubmit={handleSubmit} className="expense-form">
          <label>
            Expense title
            <input name="title" value={form.title} onChange={updateField}
              placeholder="e.g. Lunch" maxLength="100" required />
          </label>
          <label>
            Amount (₹)
            <input name="amount" type="number" min="0.01" step="0.01"
              value={form.amount} onChange={updateField} placeholder="e.g. 120" required />
          </label>
          <label>
            Category
            <select name="category" value={form.category} onChange={updateField}>
              <option>Food</option>
              <option>Travel</option>
              <option>Education</option>
              <option>Shopping</option>
              <option>Other</option>
            </select>
          </label>
          <label>
            Date
            <input name="expense_date" type="date" value={form.expense_date}
              onChange={updateField} required />
          </label>
          <label className="wide">
            Description (optional)
            <input name="description" value={form.description} onChange={updateField}
              placeholder="Add a short note" maxLength="255" />
          </label>
          <div className="form-actions wide">
            <button className="primary" type="submit">{editingId ? 'Save changes' : 'Add expense'}</button>
            {editingId && <button className="secondary" type="button" onClick={cancelEdit}>Cancel</button>}
          </div>
        </form>
      </section>

      <section className="panel">
        <div className="list-heading">
          <div>
            <p className="eyebrow">YOUR RECORDS</p>
            <h2>Expense history</h2>
          </div>
          <label className="filter">
            <span>Category</span>
            <select value={filter} onChange={event => setFilter(event.target.value)}>
              <option>All</option>
              <option>Food</option>
              <option>Travel</option>
              <option>Education</option>
              <option>Shopping</option>
              <option>Other</option>
            </select>
          </label>
        </div>

        {loading ? <p className="empty">Loading expenses...</p> :
          visibleExpenses.length === 0 ? <p className="empty">No expenses found. Add your first expense above.</p> :
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Title</th><th>Category</th><th>Date</th>
                  <th>Amount</th><th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {visibleExpenses.map(item => (
                  <tr key={item.expense_id}>
                    <td>
                      <strong>{item.title}</strong>
                      {item.description && <small className="description">{item.description}</small>}
                    </td>
                    <td><span className="category">{item.category}</span></td>
                    <td>{new Date(String(item.expense_date).slice(0, 10) + 'T00:00:00').toLocaleDateString('en-IN')}</td>
                    <td className="amount">₹{Number(item.amount).toFixed(2)}</td>
                    <td className="actions">
                      <button className="text-button" onClick={() => editExpense(item)}>Edit</button>
                      <button className="text-button delete" onClick={() => deleteExpense(item.expense_id)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        }
      </section>
      <footer>Daily Expense Tracker · React · Node.js · MySQL</footer>
    </main>
  );
}

export default App;
