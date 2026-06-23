import { Router } from "express";
import {
  createFeature,
  getFeatures,
  updateFeature,
  deleteFeature,
  checkFeature,
} from "../controllers/feature.controller.js";
import authenticate from "../middleware/auth.middleware.js";
import authorize from "../middleware/role.middleware.js";
import validate from "../middleware/validate.middleware.js";
import {
  checkFeatureSchema,
  createFeatureSchema,
  updateFeatureSchema,
} from "../validations/feature.validation.js";
import { idParamSchema } from "../validations/common.validation.js";

const router = Router();

router.post(
  "/",
  authenticate,
  authorize("ORG_ADMIN"),
  validate(createFeatureSchema),
  createFeature,
);

router.get("/", authenticate, authorize("ORG_ADMIN"), getFeatures);

router.put(
  "/:id",
  authenticate,
  authorize("ORG_ADMIN"),
  validate({ body: updateFeatureSchema, params: idParamSchema }),
  updateFeature,
);

router.delete(
  "/:id",
  authenticate,
  authorize("ORG_ADMIN"),
  validate({ params: idParamSchema }),
  deleteFeature,
);

router.post("/check", validate(checkFeatureSchema), checkFeature);

export default router;
