namespace WeatherApp.Api.DtoModels;

public class CurrentWeatherDto
{
    public string LocationName { get; set; } = string.Empty;
    public decimal TemperatureC { get; set; }
    public int Humidity { get; set; }
    public decimal WindSpeedMps { get; set; }
    public string ConditionCategory { get; set; } = string.Empty;
    public string ConditionText { get; set; } = string.Empty;
    public string Icon { get; set; } = string.Empty;
    public DateTime ObservedAtUtc { get; set; }
}
