import express from "express";
import budgetController from "../controllers/budget-controller.js";
import expensesController from "../controllers/expenses-controller.js";
import summaryController from "../controllers/summary-controller.js";

const router = new express.Router();
// budgetAPI

router.get("/api/budget", budgetController.getBudget);
router.put("/api/budget", budgetController.updateBudget);

router.get("/api/expenses", expensesController.listExpenses);
router.post("/api/expenses", expensesController.createExpense);
router.delete("/api/expenses/:id", expensesController.deleteExpense);

router.get("/api/summary", summaryController.getSummary);


export { router };
