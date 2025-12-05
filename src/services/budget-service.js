// services/budget-service.js
import { validate } from "../validations/validation.js";
import { updateBudgetValidation } from "../validations/budget-validation.js";
import { ResponseError } from "../errors/response-errror.js";
import { AppDataSource } from "../database/data-source.js";
import { Budget } from "../entities/budget.entity.js";

const budgetRepo = AppDataSource.getRepository(Budget);

const getSingleBudgetRow = async () => {
    let row = await budgetRepo.findOne({ where: {} });

    if (!row) {
        row = budgetRepo.create({ amount: 0 });
        await budgetRepo.save(row);
    }

    return row;
};


const getBudget = async () => {
   try{
        const row = await getSingleBudgetRow();
        return { amount: row.amount };
   }catch(error){
        console.log(error.message);
   }
};


const updateBudget = async (request, type) => {
    const data = validate(updateBudgetValidation, request);

    if (data.amount_budget < 0) {
        throw new ResponseError(400, "Budget must be a positive number");
    }


    let row = await getSingleBudgetRow();

    if(type == 'add'){
        row.amount = row.amount + data.amount_budget;
    }else{
        row.amount=data.amount_budget;
    }

    await budgetRepo.save(row);

    return { 
        amount: row.amount 
    };
};


const _getRawBudget = async () => {
    const row = await getSingleBudgetRow();
    return row.amount;
};


export default {
    getBudget,
    updateBudget,
    _getRawBudget
};
