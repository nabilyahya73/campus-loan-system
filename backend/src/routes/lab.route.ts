import { Router } from "express";
import { LabController } from "../controllers/lab.controller.js";
import { authenticate, authorize } from "../middlewares/auth.middleware.js";

const router = Router();

router.get("/", authenticate, LabController.getAll);
router.get("/:id", authenticate, LabController.getById);
router.post("/", authenticate, authorize("ADMIN"), LabController.create);
router.put("/:id", authenticate, authorize("ADMIN"), LabController.update);
router.delete("/:id", authenticate, authorize("ADMIN"), LabController.delete);

export default router;
