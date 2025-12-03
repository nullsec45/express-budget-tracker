// services/budget-service.js
import { validate } from "../validations/validation.js";
import { updateBudgetValidation } from "../validations/budget-validation.js";
import { ResponseError } from "../errors/response-errror.js";

let budget = 0; // in-memory

const getBudget = async () => {
    return { budget };
};

const updateBudget = async (request) => {
    const data = validate(updateBudgetValidation, request);

    if (data.budget < 0) {
        throw new ResponseError(400, "Budget must be a positive number");
    }

    budget = data.budget;

    return { budget };
};

const _getRawBudget = () => budget; // internal use (summary)

export default {
    getBudget,
    updateBudget,
    _getRawBudget
};
