import { Router } from "express";
import { authenticateUser } from "../../middlewares/auth.middleware";
import { conversationController } from "./conversations.controller";

const router = Router();

// All conversation routes require authentication
router.use(authenticateUser);

router.post("/", conversationController.createConversation);
router.get("/", conversationController.getAllConversations);
router.get("/:id", conversationController.getConversationById);
router.patch("/:id/close", conversationController.closeConversation);

export const conversationRoutes = router;