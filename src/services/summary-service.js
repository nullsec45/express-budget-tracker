import { AppDataSource } from "../database/data-source.js";
import { Budget } from "../entities/budget.entity.js";
import expenseService from "./expense-service.js";

const budgetRepo = AppDataSource.getRepository(Budget);

const getSummary = async () => {
    const budgetRow = await budgetRepo.findOneBy();
    const budget = budgetRow ? budgetRow.amount : 0;

    const totalExpense = await expenseService._getTotalExpense();

    const remaining = budget - totalExpense;

    const percentage = budget > 0
        ? Math.round((totalExpense / budget) * 100)
        : 0;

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
