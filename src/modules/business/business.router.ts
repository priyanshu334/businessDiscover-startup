import { Router } from "express";
import { authMiddleware } from "../../middleware/auth.middleware";
import { BusinessController } from "./business.controller";

const BusinessRouter = Router()

BusinessRouter.post("/",authMiddleware,BusinessController.Create)
BusinessRouter.post("/:id/location",authMiddleware,BusinessController.addLocation)
BusinessRouter.get("/me",authMiddleware,BusinessController.MyBusiness)

export default BusinessRouter