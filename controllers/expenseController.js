const {
  createExpense,
  getExpenses,
  getExpenseById,
  updateExpense,
  deleteExpense
} = require("../models/expenseModel");

exports.create = async (req, res) => {
  const { amount, category, description, date } = req.body;
  const expenseId = await createExpense(req.user.id, amount, category, description, date);
  res.json({ id: expenseId, amount, category, description, date });
};

exports.getAll = async (req, res) => {
  let { filter, startDate, endDate } = req.query;

  const today = new Date();
  if (filter === "week") {
    startDate = new Date(today.setDate(today.getDate() - 7));
    endDate = new Date();
  } else if (filter === "month") {
    startDate = new Date(today.setMonth(today.getMonth() - 1));
    endDate = new Date();
  } else if (filter === "3months") {
    startDate = new Date(today.setMonth(today.getMonth() - 3));
    endDate = new Date();
  }

  const expenses = await getExpenses(req.user.id, startDate, endDate);
  res.json({ data: expenses });
};

exports.update = async (req, res) => {
  const expense = await getExpenseById(req.params.id);
  if (!expense) return res.status(404).json({ message: "Not found" });
  if (expense.user_id !== req.user.id) return res.status(403).json({ message: "Forbidden" });

  const { amount, category, description, date } = req.body;
  await updateExpense(req.params.id, amount, category, description, date);
  res.json({ id: req.params.id, amount, category, description, date });
};

exports.delete = async (req, res) => {
  const expense = await getExpenseById(req.params.id);
  if (!expense) return res.status(404).json({ message: "Not found" });
  if (expense.user_id !== req.user.id) return res.status(403).json({ message: "Forbidden" });

  await deleteExpense(req.params.id);
  res.status(204).send();
};
