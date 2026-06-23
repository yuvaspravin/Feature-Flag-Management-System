import asyncHandler from "../utils/asyncHandler.js";
import OrganizationService from "../services/organization.service.js";
import { successResponse } from "../utils/response.js";

export const createOrganization = asyncHandler(async (req, res) => {
  const data = await OrganizationService.createOrganization(req.body);
  return successResponse(res, data, "Organization created successfully", 201);
});

export const getOrganizations = asyncHandler(async (req, res) => {
  const data = await OrganizationService.getOrganizations();
  return successResponse(res, data, "Organizations retrieved successfully", 200);
});

export const getPublicOrganizations = asyncHandler(async (req, res) => {
  const data = await OrganizationService.getPublicOrganizations();
  return successResponse(
    res,
    data,
    "Public organizations retrieved successfully",
    200,
  );
});

export const updateOrganization = asyncHandler(async (req, res) => {
  const data = await OrganizationService.updateOrganization(
    req.params.id,
    req.body,
  );
  return successResponse(res, data, "Organization updated successfully", 200);
});

export const deleteOrganization = asyncHandler(async (req, res) => {
  await OrganizationService.deleteOrganization(req.params.id);
  return successResponse(res, null, "Organization deleted successfully", 200);
});
