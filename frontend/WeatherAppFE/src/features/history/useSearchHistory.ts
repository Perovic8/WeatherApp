import { useEffect, useState } from "react";
import { historyApi } from "../../api/historyApi";
import { ApiError } from "../../api/http";
import type { SearchHistoryItemDto } from "../../types/history";

export interface UseSearchHistoryResult {
  data: SearchHistoryItemDto[] | null;
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

export function useSearchHistory(): UseSearchHistoryResult {
  const [data, setData] = useState<SearchHistoryItemDto[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchSearches = async () => {
    setLoading(true);
    setError(null);
    try {
      const list = await historyApi.getSearches();
      setData(list);
    } catch (err) {
      const message =
        err instanceof ApiError
          ? err.status === 401
            ? "Session expired, please log in again."
            : err.message || "Failed to load search history."
          : err instanceof Error
            ? err.message
            : "Failed to load search history.";
      setError(message);
      setData(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSearches();
  }, []);

  return { data, loading, error, refetch: fetchSearches };
}
