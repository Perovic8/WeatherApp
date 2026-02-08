namespace WeatherApp.Api.DtoModels;

public class SearchHistoryItemDto
{
    public Guid Id { get; set; }
    public string City { get; set; } = string.Empty;
    public DateTime SearchedAtUtc { get; set; }
    public string SummaryConditionCategory { get; set; } = string.Empty;
    public string SummaryConditionText { get; set; } = string.Empty;
    public decimal SummaryTemperatureC { get; set; }
}
