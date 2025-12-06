import express from "express";
import { errorMiddleware } from "../middlewares/error-middleware.js";
import { router } from "../routes/api.js";

export const web = express();
web.use(express.json());


web.use(router);

// web.use(errorMiddleware);
