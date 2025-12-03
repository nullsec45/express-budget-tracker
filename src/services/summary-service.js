// services/summary-service.js
import budgetService from "./budget-service.js";
import expensesService from "./expenses-service.js";

const getSummary = async () => {
    const budget = budgetService._getRawBudget();
    const expenses = expensesService._getRawExpenses();

    const totalExpense = expenses.reduce((acc, e) => acc + e.amount, 0);
    const remaining = budget - totalExpense;

    let percentage = 0;
    if (budget > 0) {
        percentage = Math.round((totalExpense / budget) * 100);
    }

    let status = "safe";
    if (percentage >= 80) status = "danger";
    else if (percentage >= 50) status = "warning";

    return {
        budget,
        totalExpense,
        remaining,
        percentage,
        status
    };
};

export default {
    getSummary
};
