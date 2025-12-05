import expenseService from "../services/expense-service.js";
import budgetService from "../services/budget-service.js";
import { ResponseError } from "../errors/response-errror.js";


const listExpense = async (req, res, next) => {
    try {
        const result = await expenseService.listExpense();
        res.status(200).json({data:result});
    } catch (e) {
        next(e);
    }
};

const createExpense = async (req, res, next) => {
    try {
        const data=req.body;

        if (data.amount <= 0) {
            throw new ResponseError(400, "Amount must be greater than 0");
        }

        const budget=await budgetService.getBudget();

        if(data.amount_expense > budget.amount){
            throw new ResponseError(400, "The total expenditure cannot be more than the budget");
        }

        const result = await expenseService.createExpense(data);
        req.body.amount_budget=parseInt(budget.amount) - parseInt(data.amount_expense);
        const {description, amount_expense, ...reqData}=data;
        await budgetService.updateBudget(reqData);

        res.status(201).json({data:result});
    } catch (e) {
        next(e);
    }
};

const deleteExpense = async (req, res, next) => {
    try {
        const id = Number(req.params.id);
        const result = await expenseService.deleteExpense(id);
        res.status(200).json({data:result});
    } catch (e) {
        next(e);
    }
};

export default {
    listExpense,
    createExpense,
    deleteExpense
};
