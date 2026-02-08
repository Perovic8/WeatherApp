using WeatherApp.Api.Dto;
using WeatherApp.Api.DtoModels;

namespace WeatherApp.Api.Interfaces;

public interface IOpenWeatherClient
{
    Task<(double Lat, double Lon, string Name)?> GetCoordinatesByCityAsync(string city, CancellationToken cancellationToken = default);
    Task<CurrentWeatherDto> GetCurrentWeatherAsync(double lat, double lon, CancellationToken cancellationToken = default);
    Task<ForecastResponseDto> GetForecastAsync(double lat, double lon, string? cityName, CancellationToken cancellationToken = default);
}
