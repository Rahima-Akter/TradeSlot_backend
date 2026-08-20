import { Router } from "express";
import { authenticateUser } from "../../middlewares/auth.middleware";
import { messageController } from "./messages.controller";

const router = Router();

// All message routes require authentication
router.use(authenticateUser);

router.get("/conversation/:conversationId", messageController.getMessagesByConversation);
router.post("/", messageController.createMessage);

export const messageRoutes = router;