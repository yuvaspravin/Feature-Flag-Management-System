import { useState, useCallback } from 'react';
import featureService from '../services/feature.service';

/**
 * useFeatureCheck Custom Hook
 * Handles loading, results, and calling feature flag status verification checks.
 */
export const useFeatureCheck = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const check = useCallback(async (orgId, featureKey) => {
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const res = await featureService.checkFeature(Number(orgId), featureKey);
      // Backend returns { success: true, data: { featureKey, enabled } }
      setResult(res?.data || null);
    } catch (err) {
      setError(err?.message || 'Network evaluation check failed.');
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    check,
    loading,
    result,
    error,
  };
};

export default useFeatureCheck;
