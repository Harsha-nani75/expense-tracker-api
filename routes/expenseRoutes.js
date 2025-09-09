const express = require("express");
const { create, getAll, update, delete: deleteExpense } = require("../controllers/expenseController");
const auth = require("../middleware/auth");

const router = express.Router();

router.post("/", auth, create);
router.get("/", auth, getAll);
router.put("/:id", auth, update);
router.delete("/:id", auth, deleteExpense);

module.exports = router;
