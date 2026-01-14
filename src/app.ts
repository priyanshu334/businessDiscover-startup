import express from 'express';
import dotenv from 'dotenv';
import AuthRouter from './modules/auth/auth.router';
import BusinessRouter from './modules/business/business.router';
import ProductRouter from './modules/products/product.route';
import SerivceRouter from './modules/service/service.router';

dotenv.config();

export const app = express();

app.use(express.json());
app.use("/api/business",BusinessRouter)


app.use("/api/auth",AuthRouter)
app.use("/api/products",ProductRouter)
app.use("api/service",SerivceRouter)
app.get("/health",(_req,res)=>{
    res.status(200).send("OK");
})
