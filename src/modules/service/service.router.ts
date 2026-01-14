import { Router } from "express";
import { authMiddleware } from "../../middleware/auth.middleware";
import { ServiceController } from "./service.controller";

const SerivceRouter = Router()

SerivceRouter.post("/:businessId",authMiddleware,ServiceController.Create)
SerivceRouter.post("/:businessId",ServiceController.list)


export default SerivceRouter