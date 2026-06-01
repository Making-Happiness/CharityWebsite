import { useState } from "react";
import { volunteerApi } from "../api/volunteerApi";

export function useVolunteer() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const apply = async (payload) => {
    setLoading(true);
    setResult(null);
    setError(null);
    try {
      const response = await volunteerApi.apply(payload);
      setResult(response.data?.data || response.data);
      return response;
    } catch (requestError) {
      setError(requestError.response?.data?.error?.message || "We could not submit your application. Please try again.");
      throw requestError;
    } finally {
      setLoading(false);
    }
  };
  return { loading, result, error, apply };
}
