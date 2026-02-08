export interface SearchHistoryItemDto {
  id: string;
  city: string;
  searchedAtUtc: string;
  summaryConditionCategory: string;
  summaryConditionText: string;
  summaryTemperatureC: number;
}

export type Search = SearchHistoryItemDto;
export type SearchHistoryItem = SearchHistoryItemDto;
