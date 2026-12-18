const express = require('express');
const router = express.Router();
const db = require('../db');

// GET all expenses
router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT * FROM expenses ORDER BY expense_date DESC, expense_id DESC'
    );
    res.json(rows);
  } catch (error) {
    res.status(500).json({ message: 'Could not fetch expenses.' });
  }
});

// GET total expenses
router.get('/total', async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT COALESCE(SUM(amount), 0) AS total FROM expenses'
    );
    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ message: 'Could not calculate total.' });
  }
});

// ADD an expense
router.post('/', async (req, res) => {
  const { title, amount, category, expense_date, description } = req.body;
  if (!title || !category || !expense_date || amount === '' ||
      amount === undefined || Number(amount) <= 0) {
    return res.status(400).json({ message: 'Enter a title, positive amount, category and date.' });
  }

  try {
    const [result] = await db.query(
      'INSERT INTO expenses (title, amount, category, expense_date, description) VALUES (?, ?, ?, ?, ?)',
      [title.trim(), Number(amount), category, expense_date, description || null]
    );
    const [rows] = await db.query('SELECT * FROM expenses WHERE expense_id = ?', [result.insertId]);
    res.status(201).json(rows[0]);
  } catch (error) {
    res.status(500).json({ message: 'Could not add expense.' });
  }
});

// UPDATE an expense
router.put('/:id', async (req, res) => {
  const { title, amount, category, expense_date, description } = req.body;
  if (!title || !category || !expense_date || amount === '' ||
      amount === undefined || Number(amount) <= 0) {
    return res.status(400).json({ message: 'Enter a title, positive amount, category and date.' });
  }

  try {
    const [result] = await db.query(
      'UPDATE expenses SET title=?, amount=?, category=?, expense_date=?, description=? WHERE expense_id=?',
      [title.trim(), Number(amount), category, expense_date, description || null, req.params.id]
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Expense not found.' });
    }
    const [rows] = await db.query('SELECT * FROM expenses WHERE expense_id = ?', [req.params.id]);
    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ message: 'Could not update expense.' });
  }
});

// DELETE an expense
router.delete('/:id', async (req, res) => {
  try {
    const [result] = await db.query('DELETE FROM expenses WHERE expense_id = ?', [req.params.id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Expense not found.' });
    }
    res.json({ message: 'Expense deleted successfully.' });
  } catch (error) {
    res.status(500).json({ message: 'Could not delete expense.' });
  }
});

module.exports = router;
