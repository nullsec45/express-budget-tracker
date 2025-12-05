import { EntitySchema } from "typeorm";

export const Budget = new EntitySchema({
  name: "Budget",
  tableName: "budgets",
  columns: {
    id: {
      primary: true,
      type: "uuid",
      generated: "uuid",
    },
    amount: {
      type: "int",
      nullable: false,
    },
  },
});
