using WeatherApp.Api.Dto;
using WeatherApp.Api.DtoModels;
using WeatherApp.Api.Interfaces;
using WeatherApp.Api.Entities;

namespace WeatherApp.Api.Services;

public sealed class WeatherService : IWeatherService
{
    private readonly IOpenWeatherClient _openWeatherClient;
    private readonly ISearchService _searchService;

    public WeatherService(IOpenWeatherClient openWeatherClient, ISearchService searchService)
    {
        _openWeatherClient = openWeatherClient;
        _searchService = searchService;
    }

    public async Task<CurrentWeatherDto> GetCurrentWeatherAsync(double lat, double lon, CancellationToken cancellationToken = default)
    {
        return await _openWeatherClient.GetCurrentWeatherAsync(lat, lon, cancellationToken);
    }

    public async Task<ForecastResponseDto?> GetForecastAsync(string city, Guid? userId, CancellationToken cancellationToken = default)
    {
        var coords = await _openWeatherClient.GetCoordinatesByCityAsync(city, cancellationToken);
        if (coords == null)
            return null;

        var dto = await _openWeatherClient.GetForecastAsync(coords.Value.Lat, coords.Value.Lon, coords.Value.Name, cancellationToken);
        if (dto.Items == null || dto.Items.Count == 0)
            return dto;

        if (userId.HasValue)
        {
            var first = dto.Items[0];
            var search = new Search
            {
                Id = Guid.NewGuid(),
                UserId = userId.Value,
                City = dto.City,
                SearchedAtUtc = DateTime.UtcNow,
                SummaryConditionCategory = first.ConditionCategory,
                SummaryConditionText = first.ConditionText,
                SummaryTemperatureC = first.TemperatureC
            };
            await _searchService.SaveSearchAsync(search, cancellationToken);
        }

        return dto;
    }
}
