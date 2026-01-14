import { Router } from "express";
import { authMiddleware } from "../../middleware/auth.middleware";
import { ProductController } from "./product.controller";

const ProductRouter = Router()


ProductRouter.post("/:businessId",authMiddleware,ProductController.create)
ProductRouter.put("/:id",authMiddleware,ProductController.update)
ProductRouter.get("/:businessId",ProductController.list)

export default ProductRouter