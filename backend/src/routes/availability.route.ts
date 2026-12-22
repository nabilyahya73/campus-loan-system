import { Router } from "express";
import { AvailabilityController } from "../controllers/availability.controller.js";
import { authenticate, authorize } from "../middlewares/auth.middleware.js";

const router = Router();

router.get("/", authenticate, AvailabilityController.getAll);
router.get(
  "/equipment/:equipmentId",
  authenticate,
  AvailabilityController.getByEquipment,
);
router.get("/:id", authenticate, AvailabilityController.getById);
router.post(
  "/",
  authenticate,
  authorize("ADMIN", "ATTENDANT"),
  AvailabilityController.create,
);
router.put(
  "/:id",
  authenticate,
  authorize("ADMIN", "ATTENDANT"),
  AvailabilityController.update,
);
router.delete(
  "/:id",
  authenticate,
  authorize("ADMIN", "ATTENDANT"),
  AvailabilityController.delete,
);

export default router;
