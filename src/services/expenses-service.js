// services/expenses-service.js
import { ResponseError } from "../errors/response-errror.js";
// import { validate } from "../validations/validation.js";
import { validate } from "../validations/validation.js";
import {
    createExpenseValidation,
    deleteExpenseValidation
} from "../validations/expenses-validation.js";

let expenses = []; // in-memory
let nextId = 1;

const listExpenses = async () => {
    return expenses;
};

const createExpense = async (request) => {
    const data = validate(createExpenseValidation, request);

    const expense = {
        id: nextId++,
        description: data.description,
        amount: data.amount
    };

    expenses.push(expense);

    return expense;
};

const deleteExpense = async (id) => {
    id = validate(deleteExpenseValidation, id);

    const index = expenses.findIndex((e) => e.id === id);

    if (index === -1) {
        throw new ResponseError(404, "Expense not found");
    }

    expenses.splice(index, 1);

    return { success: true };
};

const _getRawExpenses = () => expenses; // internal use (summary)

export default {
    listExpenses,
    createExpense,
    deleteExpense,
    _getRawExpenses
};
