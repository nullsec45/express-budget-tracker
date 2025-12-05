import budgetService from "../services/budget-service.js";

const getBudget = async (req, res, next) => {
    try {
        const result = await budgetService.getBudget();
        res.status(200).json({
            data:result
        });
    } catch (e) {
        next(e);
    }
};

const updateBudget = async (req, res, next) => {
    try {
        const result = await budgetService.updateBudget(req.body);
        res.status(200).json({
            data:result
        });
    } catch (e) {
        next(e);
    }
};

export default {
    getBudget,
    updateBudget
};
