import { useState, useEffect, useCallback } from 'react';
import organizationService from '../services/organization.service';
import toast from '../utils/notification';

/**
 * useOrganizations Custom Hook
 * Handles loading, caching, and calling organization API list methods.
 */
export const useOrganizations = () => {
  const [organizations, setOrganizations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchOrgs = useCallback(async (silent = false) => {
    if (!silent) setLoading(true);
    setError(null);
    try {
      const res = await organizationService.getPublicOrganizations();
      const orgList = res?.data || [];
      setOrganizations(orgList);
    } catch (err) {
      const errMsg = err?.message || 'Failed to retrieve organizations database.';
      setError(errMsg);
      toast.error('Sync Error', errMsg);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    const load = async () => {
      setError(null);
      try {
        const res = await organizationService.getPublicOrganizations();
        if (active) {
          setOrganizations(res?.data || []);
        }
      } catch (err) {
        if (active) {
          const errMsg = err?.message || 'Failed to retrieve organizations database.';
          setError(errMsg);
          toast.error('Sync Error', errMsg);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    load();

    return () => {
      active = false;
    };
  }, []);

  return {
    organizations,
    loading,
    error,
    refresh: fetchOrgs,
  };
};

export default useOrganizations;
