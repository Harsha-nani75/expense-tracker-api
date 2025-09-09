const pool = require("../config/db");

async function createExpense(userId, amount, category, description, date) {
  const [rows] = await pool.query(
    "INSERT INTO expenses (user_id, amount, category, description, date) VALUES (?, ?, ?, ?, ?)",
    [userId, amount, category, description, date]
  );
  return rows.insertId;
}

async function getExpenses(userId, startDate, endDate) {
  let query = "SELECT * FROM expenses WHERE user_id = ?";
  let params = [userId];

  if (startDate && endDate) {
    query += " AND date BETWEEN ? AND ?";
    params.push(startDate, endDate);
  }

  const [rows] = await pool.query(query, params);
  return rows;
}

async function getExpenseById(id) {
  const [rows] = await pool.query("SELECT * FROM expenses WHERE id = ?", [id]);
  return rows[0];
}

async function updateExpense(id, amount, category, description, date) {
  await pool.query(
    "UPDATE expenses SET amount=?, category=?, description=?, date=? WHERE id=?",
    [amount, category, description, date, id]
  );
}

async function deleteExpense(id) {
  await pool.query("DELETE FROM expenses WHERE id=?", [id]);
}

module.exports = { createExpense, getExpenses, getExpenseById, updateExpense, deleteExpense };
