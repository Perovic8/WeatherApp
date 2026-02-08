const OPENWEATHER_ICON_BASE = "https://openweathermap.org/img/wn";

export function getOpenWeatherIconUrl(iconCode: string): string {
  return `${OPENWEATHER_ICON_BASE}/${iconCode}@2x.png`;
}
