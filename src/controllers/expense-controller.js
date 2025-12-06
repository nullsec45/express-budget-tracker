// controllers/expense-controller.js
import expenseService from "../services/expense-service.js";
// import budgetService from "../services/budget-service.js";
import { ResponseError } from "../errors/response-errror.js";

class ExpenseController {

    async listExpense (req, res, next){
        try {
            const result = await expenseService.listExpense();
            res.status(result.statusCode).json(result);
        } catch (e) {
            next(e);
        }
    }

    async createExpense (req, res, next){
        try {         
            const result = await expenseService.createExpense(req.body);

            res.status(result.statusCode).json(result);
        } catch (e) {
            next(e);
        }
    }

    async deleteExpense (req, res, next) {
        try {
            const id = req.params.id;
            console.log(id);
            const result = await expenseService.deleteExpense(id);
           
            res.status(result.statusCode).json(result);
        } catch (e) {
            next(e);
        }
    }
}

export default new ExpenseController();