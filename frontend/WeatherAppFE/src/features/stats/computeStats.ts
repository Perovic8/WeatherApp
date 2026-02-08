import type { SearchHistoryItemDto } from "../../types/history";
import { formatLocalDate } from "../../utils/dateUtils";

const KNOWN_CONDITIONS = [
  "Clear",
  "Clouds",
  "Rain",
  "Snow",
  "Drizzle",
  "Thunderstorm",
  "Mist",
  "Fog",
] as const;

function normalizeCity(city: string): string {
  return city.trim();
}

function normalizeCityKey(city: string): string {
  return normalizeCity(city).toLowerCase();
}

function getConditionCategory(item: SearchHistoryItemDto): string {
  const raw =
    (item.summaryConditionCategory && item.summaryConditionCategory.trim()) ||
    (item.summaryConditionText && item.summaryConditionText.trim()) ||
    "";
  if (!raw) return "Other";
  const normalized = raw.trim();
  const known = KNOWN_CONDITIONS.find(
    (c) => c.toLowerCase() === normalized.toLowerCase()
  );
  if (known) return known;
  if (/mist|fog/i.test(normalized)) return "Mist/Fog";
  return "Other";
}

export interface TopCityRow {
  city: string;
  count: number;
}

export interface LatestSearchRow {
  id: string;
  city: string;
  searchedAtLocal: string;
  condition: string;
}

export interface ConditionCount {
  condition: string;
  count: number;
}

export interface StatsResult {
  top3Cities: TopCityRow[];
  latest3: LatestSearchRow[];
  conditionDistribution: ConditionCount[];
}

export function computeStats(items: SearchHistoryItemDto[]): StatsResult {
  if (!Array.isArray(items) || items.length === 0) {
    return {
      top3Cities: [],
      latest3: [],
      conditionDistribution: [],
    };
  }

  const cityCounts = new Map<string, number>();
  for (const item of items) {
    const key = normalizeCityKey(item.city);
    cityCounts.set(key, (cityCounts.get(key) ?? 0) + 1);
  }
  const top3Cities: TopCityRow[] = Array.from(cityCounts.entries())
    .map(([key, count]) => {
      const first = items.find((i) => normalizeCityKey(i.city) === key);
      return { city: first ? normalizeCity(first.city) : key, count };
    })
    .sort((a, b) => b.count - a.count)
    .slice(0, 3);

  const sortedByTime = [...items].sort(
    (a, b) =>
      new Date(b.searchedAtUtc).getTime() - new Date(a.searchedAtUtc).getTime()
  );
  const latest3: LatestSearchRow[] = sortedByTime.slice(0, 3).map((item) => ({
    id: item.id,
    city: normalizeCity(item.city) || "Unknown",
    searchedAtLocal: formatLocalDate(item.searchedAtUtc),
    condition:
      item.summaryConditionText ||
      item.summaryConditionCategory ||
      "—",
  }));

  const conditionCounts = new Map<string, number>();
  for (const item of items) {
    const cat = getConditionCategory(item);
    conditionCounts.set(cat, (conditionCounts.get(cat) ?? 0) + 1);
  }
  const conditionDistribution: ConditionCount[] = Array.from(
    conditionCounts.entries()
  )
    .map(([condition, count]) => ({ condition, count }))
    .sort((a, b) => b.count - a.count);

  return { top3Cities, latest3, conditionDistribution };
}
