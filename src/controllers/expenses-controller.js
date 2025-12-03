import expensesService from "../services/expenses-service.js";


const listExpenses = async (req, res, next) => {
    try {
        const result = await expensesService.listExpenses();
        res.status(200).json(result);
    } catch (e) {
        next(e);
    }
};

const createExpense = async (req, res, next) => {
    try {
        const result = await expensesService.createExpense(req.body);
        res.status(201).json(result);
    } catch (e) {
        next(e);
    }
};

const deleteExpense = async (req, res, next) => {
    try {
        const id = Number(req.params.id);
        const result = await expensesService.deleteExpense(id);
        res.status(200).json(result);
    } catch (e) {
        next(e);
    }
};

export default {
    listExpenses,
    createExpense,
    deleteExpense
};
