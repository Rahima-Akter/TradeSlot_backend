import { Router } from "express";
import { userController } from "./user.controller";
import { authenticateUser } from "../../middlewares/auth.middleware";

const router = Router();

router.use(authenticateUser);

router.get("/me", userController.getMe);
router.get("/:id", userController.getUserById);
router.patch("/me", userController.updateMe);
router.delete("/me", userController.deleteMe);

export const userRoutes = router;