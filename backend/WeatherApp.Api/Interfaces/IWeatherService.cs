using WeatherApp.Api.Dto;
using WeatherApp.Api.DtoModels;

namespace WeatherApp.Api.Interfaces;

public interface IWeatherService
{
    Task<CurrentWeatherDto> GetCurrentWeatherAsync(double lat, double lon, CancellationToken cancellationToken = default);
    Task<ForecastResponseDto?> GetForecastAsync(string city, Guid? userId, CancellationToken cancellationToken = default);
}
