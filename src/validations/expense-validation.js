import Joi from "joi";

export const createExpenseValidation = Joi.object({
    description: Joi.string().required(),
    amount_expense: Joi.number().min(1).required()
});

export const deleteExpenseValidation = Joi.number().min(1).required();
