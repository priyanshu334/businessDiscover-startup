import express from 'express';
import dotenv from 'dotenv';
import AuthRouter from './modules/auth/auth.router';
import BusinessRouter from './modules/business/business.router';
import ProductRouter from './modules/products/product.route';
import SerivceRouter from './modules/service/service.router';
import SearchRouter from './modules/search/search.router';
import { metricsMiddleware } from './middleware/metrics.middleware';
import { register } from './metrics';
import UserRouter from './modules/users/user.router';
import UploadRouter from './modules/uploads/upload.router';

dotenv.config();

export const app = express();

app.use(express.json());
app.use("/api/business",BusinessRouter)

app.use(metricsMiddleware)
app.use("/uploads",UploadRouter)
app.use("/api/auth",AuthRouter)
app.use("/api/products",ProductRouter)
app.use("/api/service",SerivceRouter)
app.use("/api/search",SearchRouter)
app.use("/api/users",UserRouter)
app.get("/health",(_req,res)=>{
    res.status(200).send("OK");
})
app.get("/metrics",async(_,res)=>{
    res.set("Content_Type",register.contentType)
    res.end(await register.metrics())
})