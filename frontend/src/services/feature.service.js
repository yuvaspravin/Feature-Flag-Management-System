import axiosInstance from '../api/axiosInstance';

/**
 * Feature Flags Service Client
 * Handles full CRUD operations and evaluation checks against Express backend.
 */
export const featureService = {
  /**
   * Retrieves all feature flags for the logged in user's organization
   */
  getFeatures: async () => {
    // Returns { success: true, data: [...] }
    return axiosInstance.get('/features');
  },

  /**
   * Retrieves a single feature flag by its ID
   * @param {string} id 
   */
  getFeatureById: async (id) => {
    const res = await axiosInstance.get('/features');
    const features = res.data || [];
    const item = features.find((f) => f.id === Number(id));
    if (item) {
      return { success: true, data: item };
    }
    throw new Error('Feature flag not found.');
  },

  /**
   * Creates a new feature flag
   * @param {object} payload 
   */
  createFeature: async (payload) => {
    // PostgreSQL schema only stores featureKey and enabled
    return axiosInstance.post('/features', {
      featureKey: payload.key,
      enabled: payload.status === 'ENABLED' || payload.status === true,
    });
  },

  /**
   * Updates an existing feature flag
   * @param {string} id 
   * @param {object} payload 
   */
  updateFeature: async (id, payload) => {
    return axiosInstance.put(`/features/${id}`, {
      featureKey: payload.key,
      enabled: payload.status === 'ENABLED' || payload.status === true,
    });
  },

  /**
   * Deletes a feature flag
   * @param {string} id 
   */
  deleteFeature: async (id) => {
    return axiosInstance.delete(`/features/${id}`);
  },

  /**
   * Toggles the status of a feature flag by calling PUT update
   * @param {string} id 
   * @param {string} featureKey 
   * @param {boolean} currentEnabled 
   */
  toggleFeatureStatus: async (id, featureKey, currentEnabled) => {
    return axiosInstance.put(`/features/${id}`, {
      featureKey,
      enabled: !currentEnabled,
    });
  },

  /**
   * Evaluates feature flag status for a given organization ID and feature key
   * @param {number} organizationId 
   * @param {string} featureKey 
   */
  checkFeature: async (organizationId, featureKey) => {
    // Calls POST /api/features/check
    return axiosInstance.post('/features/check', {
      organizationId: Number(organizationId),
      featureKey,
    });
  }
};

export default featureService;
