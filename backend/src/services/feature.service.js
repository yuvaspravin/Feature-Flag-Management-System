import FeatureRepository from "../repositories/feature.repository.js";
import AppError from "../errors/AppError.js";

const createFeature = async (organizationId, featureKey, enabled) => {
  const existingFeature = await FeatureRepository.findByKeyAndOrg(
    organizationId,
    featureKey,
  );

  if (existingFeature) {
    throw new AppError("Feature already exists", 409);
  }

  return await FeatureRepository.create({
    organizationId,
    featureKey,
    enabled,
  });
};

const getFeatures = async (organizationId) => {
  return await FeatureRepository.findAllByOrg(organizationId);
};

const updateFeature = async (id, organizationId, featureKey, enabled) => {
  const feature = await FeatureRepository.findByIdAndOrg(id, organizationId);

  if (!feature) {
    throw new AppError("Feature not found", 404);
  }

  // Prevent duplicate feature keys in the same organization
  const duplicateFeature = await FeatureRepository.findOtherByKeyAndOrg(
    id,
    organizationId,
    featureKey,
  );

  if (duplicateFeature) {
    throw new AppError("Feature key already exists for this organization", 409);
  }

  return await FeatureRepository.update(id, {
    featureKey,
    enabled,
  });
};

const deleteFeature = async (id, organizationId) => {
  const feature = await FeatureRepository.findByIdAndOrg(id, organizationId);

  if (!feature) {
    throw new AppError("Feature not found", 404);
  }

  await FeatureRepository.deleteById(id);
};

const checkFeature = async (organizationId, featureKey) => {
  const feature = await FeatureRepository.findByKeyAndOrg(
    organizationId,
    featureKey,
  );

  return {
    featureKey,
    enabled: feature ? feature.enabled : false,
  };
};

export default {
  createFeature,
  getFeatures,
  updateFeature,
  deleteFeature,
  checkFeature,
};
