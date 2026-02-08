import { apiGet } from "./http";
import type { CurrentWeatherDto } from "../types/weather";
import type { ForecastResponseDto } from "../types/weather";

export const weatherApi = {
  current: (lat: number, lon: number) =>
    apiGet<CurrentWeatherDto>(`/weather/current?lat=${lat}&lon=${lon}`),

  forecastByCity: (city: string) =>
    apiGet<ForecastResponseDto>(`/weather/forecast?city=${encodeURIComponent(city)}`),
};
