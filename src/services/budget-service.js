// services/budget-service.js
import { validate } from "../validations/validation.js";
import { updateBudgetValidation } from "../validations/budget-validation.js";
import { ResponseError } from "../errors/response-errror.js";
import { AppDataSource } from "../database/data-source.js";
import { Budget } from "../entities/budget.entity.js";
import { responseValue, responseValueWithData } from "../utils/response.js";
import budgetService from "../services/budget-service.js";


const budgetRepo = AppDataSource.getRepository(Budget);

class BudgetService{
    constructor(){

    }

    get budgetRepo() {
        return AppDataSource.getRepository(Budget);
    }

    async _getSingleBudgetRow(){
        let row = await budgetRepo.findOne({ where: {} });

        if (!row) {
            row = budgetRepo.create({ amount: 0 });
            await budgetRepo.save(row);
        }

        return row;
    }

    async getBudget() {
        try {
            const result = await this._getSingleBudgetRow();
            return  responseValueWithData(true, 200, 'Success get budget', result);
        } catch (error) {
            return responseValue(false, 500, error.message || 'Internal server error');
        }
    }

    async updateBudget(request, type){
        try{
            const data=validate(updateBudgetValidation, request);

            if(data.amount_budget < 0){
                return responseValue(false, 400, 'Budget must be a positive number');
            }

            let row=await this._getSingleBudgetRow();

            if (type === 'add'){
                row.amount =  row.amount + data.amount_budget;
            }else{
                row.amount = data.amount_budget;
            }

            const result=await this.budgetRepo.save(row);

            return responseValueWithData(true, 200, 'Success update budget', result);
        }catch(error){
            return responseValue(false, 500, error.message || 'Internal server error');
        }
    }

    async getRawBudget() {
        const row = await this._getSingleBudgetRow();
        return row.amount;
    }
}

export default new BudgetService();