import { Router } from "express";
import { UserController } from "../controllers/user.controller.js";
import { authenticate, authorize } from "../middlewares/auth.middleware.js";

const router = Router();

// Public routes
router.post("/register", UserController.register);
router.post("/login", UserController.login);

// Protected routes
router.get("/me", authenticate, UserController.getMe);
router.get("/", authenticate, authorize("ADMIN"), UserController.getAll);
router.get("/:id", authenticate, UserController.getById);
router.put("/:id", authenticate, UserController.update);
router.delete("/:id", authenticate, authorize("ADMIN"), UserController.delete);

export default router;
