import express from "express";
import budgetController from "../controllers/budget-controller.js";
import expenseController from "../controllers/expense-controller.js";
import summaryController from "../controllers/summary-controller.js";

const router = new express.Router();
// budgetAPI

router.get("/api/budgets", budgetController.getBudget);
router.put("/api/budgets", budgetController.updateBudget);

router.get("/api/expenses", expenseController.listExpense);
router.post("/api/expenses", expenseController.createExpense);
router.delete("/api/expenses/:id", expenseController.deleteExpense);

router.get("/api/summary", summaryController.getSummary);


export { router };
