import { Router } from "express";
import {
  createOrganization,
  getOrganizations,
  getPublicOrganizations,
  updateOrganization,
  deleteOrganization,
} from "../controllers/organization.controller.js";
import authenticate from "../middleware/auth.middleware.js";
import authorize from "../middleware/role.middleware.js";
import validate from "../middleware/validate.middleware.js";
import { createOrganizationSchema } from "../validations/organization.validation.js";
import { idParamSchema } from "../validations/common.validation.js";

const router = Router();

router.get("/public", getPublicOrganizations);

router.post(
  "/",
  authenticate,
  authorize("SUPER_ADMIN"),
  validate(createOrganizationSchema),
  createOrganization,
);

router.get("/", authenticate, authorize("SUPER_ADMIN"), getOrganizations);

router.put(
  "/:id",
  authenticate,
  authorize("SUPER_ADMIN"),
  validate({ body: createOrganizationSchema, params: idParamSchema }),
  updateOrganization,
);

router.delete(
  "/:id",
  authenticate,
  authorize("SUPER_ADMIN"),
  validate({ params: idParamSchema }),
  deleteOrganization,
);

export default router;
