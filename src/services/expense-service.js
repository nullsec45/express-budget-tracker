import { AppDataSource } from "../database/data-source.js";
import { Expense } from "../entities/expense.entity.js";
import { validate } from "../validations/validation.js";
import { createExpenseValidation } from "../validations/expense-validation.js";
import { ResponseError } from "../errors/response-errror.js";

const repo = AppDataSource.getRepository(Expense);

const listExpense = async () => {
    return await repo.find();
};


const createExpense = async (request) => {
    const data = validate(createExpenseValidation, request);

    const expense = repo.create({
        description: data.description,
        amount: data.amount_expense
    });

    await repo.save(expense);

    return expense;
};

const deleteExpense = async (id) => {
    const expense = await repo.findOneBy({ id });

    if (!expense) {
        throw new ResponseError(404, "Expense not found");
    }

    await repo.delete(id);

    return { success: true };
};

const _getTotalExpense = async () => {
    const result = await repo
        .createQueryBuilder("expense")
        .select("SUM(expense.amount)", "total")
        .getRawOne();

    return Number(result.total) || 0;
};

export default {
    listExpense,
    createExpense,
    deleteExpense,
    _getTotalExpense
};
