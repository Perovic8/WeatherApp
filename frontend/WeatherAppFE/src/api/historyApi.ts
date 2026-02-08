import { apiGet } from "./http";
import type { SearchHistoryItemDto } from "../types/history";

export const historyApi = {
  getSearches: () => apiGet<SearchHistoryItemDto[]>("/searches"),
};
