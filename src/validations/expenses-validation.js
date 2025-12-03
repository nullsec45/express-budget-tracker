import Joi from "joi";

export const createExpenseValidation = Joi.object({
    description: Joi.string().min(1).required(),
    amount: Joi.number().min(1).required()
});

export const deleteExpenseValidation = Joi.number().min(1).required();
