import AuthService from "../services/auth.service.js";
import asyncHandler from "../utils/asyncHandler.js";
import { successResponse } from "../utils/response.js";

export const superAdminLogin = asyncHandler(async (req, res) => {
  const data = await AuthService.superAdminLogin(req.body);
  return successResponse(res, data, "Login successful", 200);
});

export const adminSignup = asyncHandler(async (req, res) => {
  const data = await AuthService.adminSignup(req.body);
  return successResponse(
    res,
    data,
    "Organization Admin registered successfully",
    201,
  );
});

export const adminLogin = asyncHandler(async (req, res) => {
  const data = await AuthService.adminLogin(req.body);
  return successResponse(res, data, "Login successful", 200);
});
