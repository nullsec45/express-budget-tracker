import { AppDataSource } from "../database/data-source.js";
import { Expense } from "../entities/expense.entity.js";
import { validate } from "../validations/validation.js";
import { createExpenseValidation } from "../validations/expense-validation.js";
import { responseValue, responseValueWithData } from "../utils/response.js";
import budgetService from "../services/budget-service.js";
import { isUUID} from "../utils/is-uuid.js";


class ExpenseService {
    
    get expenseRepo() {
        return AppDataSource.getRepository(Expense);
    }

    async listExpense() {
        try{
            const resuilt= await this.expenseRepo.find();

            return responseValueWithData(true, 200, 'Success Get Data Expense', resuilt);
        }catch(error){
            return responseValue(false, 500, error.message || 'Internal server error');
        }
    }

   async createExpense(request) {
       try {
            const data = validate(createExpenseValidation, request);

            if (data.amount_expense <= 0) {
                return responseValue(false, 400, "Amount must be greater than 0");
            }

            const budgetResult = await budgetService.getBudget(); 
            
            if (!budgetResult.status || !budgetResult.data) {
                return responseValue(false, 404, "Budget data not found");
            }

            const currentBudget = parseInt(budgetResult.data.amount);

            if (data.amount_expense > currentBudget) {
                return responseValue(false, 400, "The total expenditure cannot be more than the budget");
            }

            const expense = this.expenseRepo.create({
                description: data.description,
                amount: data.amount_expense
            });

            const result = await this.expenseRepo.save(expense);

            const remainingBudget = currentBudget - parseInt(data.amount_expense);

            await budgetService.updateBudget({
                amount_budget: remainingBudget
            }, 'reduce');

            return responseValueWithData(true, 201, 'Success create expense', result);

       } catch (error) {
            return responseValue(false, 500, error.message || 'Internal server error');
       }
    }

    async deleteExpense(id) {
       try{
            if (!isUUID(id)){
                return responseValue(false, 400, 'Bad query params');
            }
            const expense = await this.expenseRepo.findOneBy({ id });

            if (!expense) {
                return responseValue(false, 404, 'Expense not found');
            }

            const amountExpense=expense.amount;

            await this.expenseRepo.delete(id);

            const budgetResult = await budgetService.getBudget(); 
            
            if (!budgetResult.status || !budgetResult.data) {
                return responseValue(false, 404, "Budget data not found");
            }

            await budgetService.updateBudget({
                amount_budget:amountExpense
            }, 'add');

            return responseValue(true, 200, 'Sucess delete expense');
       }catch(error){
            return responseValue(false, 500, error.message || 'Internal server error');
       }
    }

    async _getTotalExpense() {
        const result = await this.expenseRepo
            .createQueryBuilder("expense")
            .select("SUM(expense.amount)", "total")
            .getRawOne();

        return Number(result.total) || 0;
    }
}

export default new ExpenseService();