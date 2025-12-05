import { EntitySchema } from "typeorm";

export const Expense = new EntitySchema({
  name: "Expense",
  tableName: "expenses",
  columns: {
    id: {
      primary: true,
      type: "uuid",
      generated: "uuid",
    },
    description: {
      type: "text",
      nullable: false,
    },
    amount: {
      type: "int",
      nullable: false,
    },
  },
});
