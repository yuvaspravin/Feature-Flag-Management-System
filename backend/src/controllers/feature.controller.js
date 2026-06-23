import asyncHandler from "../utils/asyncHandler.js";
import FeatureService from "../services/feature.service.js";
import { successResponse } from "../utils/response.js";

export const createFeature = asyncHandler(async (req, res) => {
  const data = await FeatureService.createFeature(
    req.user.organizationId,
    req.body.featureKey,
    req.body.enabled,
  );
  return successResponse(res, data, "Feature created successfully", 201);
});

export const getFeatures = asyncHandler(async (req, res) => {
  const data = await FeatureService.getFeatures(req.user.organizationId);
  return successResponse(res, data, "Features retrieved successfully", 200);
});

export const updateFeature = asyncHandler(async (req, res) => {
  const data = await FeatureService.updateFeature(
    req.params.id,
    req.user.organizationId,
    req.body.featureKey,
    req.body.enabled,
  );
  return successResponse(res, data, "Feature updated successfully", 200);
});

export const deleteFeature = asyncHandler(async (req, res) => {
  await FeatureService.deleteFeature(req.params.id, req.user.organizationId);
  return successResponse(res, null, "Feature deleted successfully", 200);
});

export const checkFeature = asyncHandler(async (req, res) => {
  const data = await FeatureService.checkFeature(
    req.body.organizationId,
    req.body.featureKey,
  );
  return successResponse(res, data, "Feature check successful", 200);
});
