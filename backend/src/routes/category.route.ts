import { Router } from "express";
import { CategoryController } from "../controllers/category.controller.js";
import { authenticate, authorize } from "../middlewares/auth.middleware.js";

const router = Router();

router.get("/", authenticate, CategoryController.getAll);
router.get("/:id", authenticate, CategoryController.getById);
router.post("/", authenticate, authorize("ADMIN"), CategoryController.create);
router.put("/:id", authenticate, authorize("ADMIN"), CategoryController.update);
router.delete(
  "/:id",
  authenticate,
  authorize("ADMIN"),
  CategoryController.delete,
);

export default router;
