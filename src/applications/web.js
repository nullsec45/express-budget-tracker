import express from "express";
import { errorMiddleware } from "../middlewares/error-middleware.js";
import { router } from "../routes/api.js";
import cors from "cors";

export const web = express();
web.use(express.json());


web.use(cors());
web.use(router);

// web.use(errorMiddleware);
