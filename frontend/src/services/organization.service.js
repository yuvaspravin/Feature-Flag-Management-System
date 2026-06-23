import axiosInstance from "../api/axiosInstance";

/**
 * Organization Service Client
 * Simulates REST calls using Feature Flag Management Axios client wrappers.
 */
export const organizationService = {
  /**
   * Fetch all organizations from Express backend
   */
  getOrganizations: async () => {
    // Returns { success: true, data: [...] }
    return axiosInstance.get("/organizations");
  },

  /**
   * Fetch a lightweight list of organizations from public endpoint (unauthenticated)
   */
  getPublicOrganizations: async () => {
    // Returns { success: true, data: [...] }
    return axiosInstance.get("/organizations/public");
  },

  /**
   * Create a new organization on backend
   * @param {object} payload
   */
  createOrganization: async (payload) => {
    // PostgreSQL schema only stores name in database
    return axiosInstance.post("/organizations", {
      name: payload.name,
    });
  },

  /**
   * Update an existing organization profile
   * @param {string} id
   * @param {object} payload
   */
  updateOrganization: async (id, payload) => {
    // Backwards-compatible fallback link if update is added
    return axiosInstance.put(`/organizations/${id}`, {
      name: payload.name,
    });
  },

  /**
   * Delete an organization
   * @param {string} id
   */
  deleteOrganization: async (id) => {
    // Backwards-compatible fallback link if delete is added
    return axiosInstance.delete(`/organizations/${id}`);
  },
};

export default organizationService;
