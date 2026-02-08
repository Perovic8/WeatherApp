export interface CurrentWeatherDto {
    locationName: string;
    temperatureC: number;
    humidity: number;
    windSpeedMps: number;
    conditionCategory: string;
    conditionText: string;
    icon: string;
    observedAtUtc: string;
  }

  export interface ForecastItemDto {
    timestampUtc: string;
    temperatureC: number;
    humidity: number;
    windSpeedMps: number;
    conditionCategory: string;
    conditionText: string;
    icon: string;
  }

  export interface ForecastResponseDto {
    city: string;
    items: ForecastItemDto[];
  }

