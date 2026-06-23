import { Router } from "express";
import {
  superAdminLogin,
  adminSignup,
  adminLogin,
} from "../controllers/auth.controller.js";
import {
  superAdminLoginSchema,
  adminSignupSchema,
  adminLoginSchema,
} from "../validations/auth.validation.js";
import validate from "../middleware/validate.middleware.js";

const router = Router();

router.post(
  "/super-admin/login",
  validate(superAdminLoginSchema),
  superAdminLogin,
);

router.post("/signup", validate(adminSignupSchema), adminSignup);

router.post("/login", validate(adminLoginSchema), adminLogin);

export default router;
