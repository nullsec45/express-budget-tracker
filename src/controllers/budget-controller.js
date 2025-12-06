import budgetService from "../services/budget-service.js";

class BudgetController {
    async getBudget(req, res, next){
        try {
            const result = await budgetService.getBudget();
            
            res.status(result.statusCode).json(result);
        } catch (e) {
            next(e);
        }
    }

    async updateBudget(req, res, next){
        try {
            const result = await budgetService.updateBudget(req.body, 'add');
            
            res.status(result.statusCode).json(result);
        } catch (e) {
            next(e);
        }
    }
}

export default new BudgetController();