namespace WeatherApp.Api.Entities;

public class Search
{
    public Guid Id { get; set; }
    public Guid UserId { get; set; }
    public string City { get; set; } = string.Empty;
    public DateTime SearchedAtUtc { get; set; }
    public string SummaryConditionCategory { get; set; } = string.Empty;
    public decimal SummaryTemperatureC { get; set; }
    public string SummaryConditionText { get; set; } = string.Empty;
}
