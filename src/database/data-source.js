import { DataSource } from "typeorm";
import { Expense } from "../entities/expense.entity.js";
import { Budget } from "../entities/budget.entity.js";
import "dotenv/config";

export const AppDataSource = new DataSource({
  type: "mysql",
  host: process.env.DB_HOST || "localhost",
  port: parseInt(process.env.DB_PORT, 10) || 3306,
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  entities: [Budget, Expense],
  migrations: ["src/migrations/*.cjs"],
  synchronize: false,
});