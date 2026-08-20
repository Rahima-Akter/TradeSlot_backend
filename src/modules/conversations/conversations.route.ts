import { Router } from "express";
import { authenticateUser } from "../../middlewares/auth.middleware";
import { conversationController } from "./conversations.controller";

const router = Router();

// All conversation routes require authentication
router.use(authenticateUser);

router.get("/", conversationController.getAllConversations);
router.get("/:id", conversationController.getConversationById);
router.post("/", conversationController.createConversation);
router.patch("/:id/close", conversationController.closeConversation);

export const conversationRoutes = router;