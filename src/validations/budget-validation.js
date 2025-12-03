import Joi from "joi";

export const updateBudgetValidation = Joi.object({
    budget: Joi.number().min(0).required()
});
