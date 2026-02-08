using WeatherApp.Api.DtoModels;

namespace WeatherApp.Api.Dto;

public class ForecastResponseDto
{
    public string City { get; set; } = string.Empty;
    public List<ForecastItemDto> Items { get; set; } = new();
}
