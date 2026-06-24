import { useState, useCallback } from 'react';
import { runInference } from '../services/aiService';
import { useAuth } from '../context/AuthContext';
import type { AIInferenceResponse } from '../types';

export function useAI() {
  const { token } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AIInferenceResponse | null>(null);

  const predict = useCallback(async (prompt: string) => {
    if (!token) {
      const msg = 'Not authenticated';
      setError(msg);
      throw new Error(msg);
    }
    setLoading(true);
    setError(null);
    try {
      const data = await runInference({ prompt }, token);
      setResult(data);
      return data;
    } catch (e) {
      const msg = e instanceof Error ? e.message : 'Inference failed';
      setError(msg);
      throw e;
    } finally {
      setLoading(false);
    }
  }, [token]);

  return { predict, loading, error, result };
}
