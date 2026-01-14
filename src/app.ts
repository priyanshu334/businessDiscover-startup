import express from "express";
import dotenv from "dotenv";
import helmet from "helmet";
import cors from "cors";
import rateLimit from "express-rate-limit";

import AuthRouter from "./modules/auth/auth.router";
import BusinessRouter from "./modules/business/business.router";
import ProductRouter from "./modules/products/product.route";
import SerivceRouter from "./modules/service/service.router";
import SearchRouter from "./modules/search/search.router";
import UserRouter from "./modules/users/user.router";
import UploadRouter from "./modules/uploads/upload.router";

import { metricsMiddleware } from "./middleware/metrics.middleware";
import { register } from "./metrics";
import { requestIdMiddleware } from "./middleware/requestId.middleware";
import { loggerMiddleware } from "./middleware/logger.middlewar";

dotenv.config();

export const app = express();

/* ---------------- GLOBAL MIDDLEWARES ---------------- */

app.use(helmet());
app.use(cors({ origin: "*" })); // later restrict
app.use(express.json({ limit: "1mb" }));
app.use(requestIdMiddleware);
app.use(loggerMiddleware);

/* ---------------- RATE LIMIT ---------------- */

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 300,
});

app.use(limiter);

/* ---------------- METRICS ---------------- */

app.use(metricsMiddleware);

/* ---------------- ROUTES ---------------- */

app.use("/api/auth", AuthRouter);
app.use("/api/users", UserRouter);
app.use("/api/business", BusinessRouter);
app.use("/api/products", ProductRouter);
app.use("/api/service", SerivceRouter);
app.use("/api/search", SearchRouter);
app.use("/uploads", UploadRouter);

/* ---------------- HEALTH & METRICS ---------------- */

app.get("/health", (_req, res) => {
  res.status(200).send("OK");
});

app.get("/metrics", async (_req, res) => {
  res.set("Content-Type", register.contentType);
  res.end(await register.metrics());
});

/* ---------------- ERROR HANDLER (NEXT STEP) ---------------- */
// app.use(globalErrorHandler); // we add this next

