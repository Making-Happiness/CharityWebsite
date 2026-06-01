import { useDonationStore } from "../store/donationStore";
import { donationApi } from "../api/donationApi";

export function useDonation() {
  const { loading, setLoading, result, error, setResult, setError } = useDonationStore();
  const submitDonation = async (payload) => {
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const response = await donationApi.checkout(payload);
      setResult(response.data?.data || response.data);
      return response;
    } catch (requestError) {
      const message = requestError.response?.data?.error?.message || "We could not start checkout. Please review your details and try again.";
      setError(message);
      throw requestError;
    } finally {
      setLoading(false);
    }
  };
  return { loading, result, error, submitDonation };
}
