import { Router } from "express";
import { authMiddleware } from "../../middleware/auth.middleware";
import { UserController } from "./user.controller";

const UserRouter = Router()

UserRouter.get("/me",authMiddleware,UserController.me)
UserRouter.post("/profile",authMiddleware,UserController.updateProfile)
UserRouter.post("/interest",authMiddleware,UserController.setInterests)

export default UserRouter