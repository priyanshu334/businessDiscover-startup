import { Router } from "express";
import { authMiddleware } from "../../middleware/auth.middleware";
import { upload } from "../../middleware/upload.middleware";
import { UploadController } from "./upload.controller";

const UploadRouter = Router()

UploadRouter.post("/image",authMiddleware,upload.single("image"),UploadController.upload)
export default UploadRouter