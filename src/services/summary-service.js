import { AppDataSource } from "../database/data-source.js";
import { Budget } from "../entities/budget.entity.js";
import expenseService from "./expense-service.js"; 
import { responseValue, responseValueWithData } from "../utils/response.js";

class SummaryService {

    get budgetRepo() {
        return AppDataSource.getRepository(Budget);
    }

    async getSummary() {
        try{
            const budgetRow=await this.budgetRepo.findOne({where:{}});
            const currentBalance=budgetRow ? parseInt(budgetRow.amount) : 0;

            const totalExpense=await expenseService._getTotalExpense();
            const initialBudget=currentBalance + totalExpense;

            let percentage=0;
            if (initialBudget > 0) {
                percentage = Math.round((totalExpense / initialBudget) * 100);
            }else if(totalExpense > 0){
                percentage=100;
            }

            let status="safe";

            if(percentage > 80) {
                status="danger";
            }else if(percentage > 50){
                status="warning";
            }else{
                status="safe";
            }

            const data = {
                budget: initialBudget,
                totalExpense,
                remaining: currentBalance,
                percentage,
                status
            };



            return responseValueWithData(true, 200, 'Success get summary', data);
        }catch(error){
            return responseValue(false, 500, error.message || 'Internal server error');
        }
    }
}

export default new SummaryService();