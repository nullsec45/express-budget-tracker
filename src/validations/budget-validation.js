import Joi from "joi";

export const updateBudgetValidation = Joi.object({
    amount_budget: Joi.number().required()
});
