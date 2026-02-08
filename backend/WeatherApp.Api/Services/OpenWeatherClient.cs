using System.Net;
using System.Text.Json;
using Microsoft.Extensions.Options;
using WeatherApp.Api.Dto;
using WeatherApp.Api.DtoModels;
using WeatherApp.Api.Interfaces;
using WeatherApp.Api.Options;

namespace WeatherApp.Api.Services;

public sealed class OpenWeatherClient : IOpenWeatherClient
{
    private readonly HttpClient _httpClient;
    private readonly OpenWeatherOptions _options;
    private static readonly JsonSerializerOptions JsonOptions = new() { PropertyNameCaseInsensitive = true };

    public OpenWeatherClient(HttpClient httpClient, IOptions<OpenWeatherOptions> options)
    {
        _httpClient = httpClient;
        _options = options.Value;
        _httpClient.BaseAddress = new Uri(_options.BaseUrl.TrimEnd('/'));
        _httpClient.Timeout = TimeSpan.FromSeconds(_options.TimeoutSeconds);
    }

    public async Task<(double Lat, double Lon, string Name)?> GetCoordinatesByCityAsync(string city, CancellationToken cancellationToken = default)
    {
        if (string.IsNullOrWhiteSpace(city))
            return null;

        var encoded = Uri.EscapeDataString(city.Trim());
        var url = $"/geo/1.0/direct?q={encoded}&limit=1&appid={_options.ApiKey}";
        using var response = await _httpClient.GetAsync(url, cancellationToken);
        await EnsureSuccessOrThrowAsync(response, "Geocoding", cancellationToken);

        var list = await response.Content.ReadFromJsonAsync<List<GeoItem>>(JsonOptions, cancellationToken);
        var first = list?.FirstOrDefault();
        if (first == null)
            return null;

        return (first.Lat, first.Lon, first.Name);
    }

    public async Task<CurrentWeatherDto> GetCurrentWeatherAsync(double lat, double lon, CancellationToken cancellationToken = default)
    {
        var url = $"/data/2.5/weather?lat={lat}&lon={lon}&appid={_options.ApiKey}&units={_options.Units}";
        using var response = await _httpClient.GetAsync(url, cancellationToken);
        await EnsureSuccessOrThrowAsync(response, "Current weather", cancellationToken);

        var data = await response.Content.ReadFromJsonAsync<CurrentWeatherResponse>(JsonOptions, cancellationToken)
            ?? throw new OpenWeatherException("Invalid response from current weather API.", HttpStatusCode.BadGateway);

        return MapToCurrentWeatherDto(data, lat, lon);
    }

    public async Task<ForecastResponseDto> GetForecastAsync(double lat, double lon, string? cityName, CancellationToken cancellationToken = default)
    {
        var url = $"/data/2.5/forecast?lat={lat}&lon={lon}&appid={_options.ApiKey}&units={_options.Units}";
        using var response = await _httpClient.GetAsync(url, cancellationToken);
        await EnsureSuccessOrThrowAsync(response, "Forecast", cancellationToken);

        var data = await response.Content.ReadFromJsonAsync<ForecastResponse>(JsonOptions, cancellationToken)
            ?? throw new OpenWeatherException("Invalid response from forecast API.", HttpStatusCode.BadGateway);

        var city = cityName ?? data.City?.Name ?? "Unknown";
        var items = data.List
            .Select(i => new ForecastItemDto
            {
                TimestampUtc = DateTimeOffset.FromUnixTimeSeconds(i.Dt).UtcDateTime,
                TemperatureC = (decimal)(i.Main?.Temp ?? 0),
                Humidity = i.Main?.Humidity ?? 0,
                WindSpeedMps = (decimal)(i.Wind?.Speed ?? 0),
                ConditionCategory = i.Weather?.FirstOrDefault()?.Main ?? string.Empty,
                ConditionText = i.Weather?.FirstOrDefault()?.Description ?? string.Empty,
                Icon = i.Weather?.FirstOrDefault()?.Icon ?? string.Empty
            })
            .ToList();

        return new ForecastResponseDto { City = city, Items = items };
    }

    private static CurrentWeatherDto MapToCurrentWeatherDto(CurrentWeatherResponse data, double lat, double lon)
    {
        var weather = data.Weather?.FirstOrDefault();
        var observedAt = data.Dt > 0
            ? DateTimeOffset.FromUnixTimeSeconds(data.Dt).UtcDateTime
            : DateTime.UtcNow;

        return new CurrentWeatherDto
        {
            LocationName = string.IsNullOrEmpty(data.Name) ? $"{lat:F2}, {lon:F2}" : data.Name,
            TemperatureC = (decimal)(data.Main?.Temp ?? 0),
            Humidity = data.Main?.Humidity ?? 0,
            WindSpeedMps = (decimal)(data.Wind?.Speed ?? 0),
            ConditionCategory = weather?.Main ?? string.Empty,
            ConditionText = weather?.Description ?? string.Empty,
            Icon = weather?.Icon ?? string.Empty,
            ObservedAtUtc = observedAt
        };
    }

    private async Task EnsureSuccessOrThrowAsync(HttpResponseMessage response, string operation, CancellationToken cancellationToken)
    {
        if (response.IsSuccessStatusCode)
            return;

        var body = await response.Content.ReadAsStringAsync(cancellationToken);
        var message = string.IsNullOrEmpty(body)
            ? $"OpenWeather {operation} failed with status {(int)response.StatusCode}."
            : $"OpenWeather {operation} failed: {body}";
        throw new OpenWeatherException(message, HttpStatusCode.BadGateway);
    }
}

public sealed class OpenWeatherException : Exception
{
    public HttpStatusCode SuggestedStatusCode { get; }

    public OpenWeatherException(string message, HttpStatusCode suggestedStatusCode)
        : base(message)
    {
        SuggestedStatusCode = suggestedStatusCode;
    }
}
