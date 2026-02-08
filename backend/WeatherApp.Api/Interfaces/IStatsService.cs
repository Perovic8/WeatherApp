using WeatherApp.Api.DtoModels;

namespace WeatherApp.Api.Interfaces;

public interface IStatsService
{
    Task<List<TopCityDto>> GetTopCitiesAsync(Guid userId, CancellationToken cancellationToken = default);
    Task<List<LatestSearchDto>> GetLatestSearchesAsync(Guid userId, CancellationToken cancellationToken = default);
    Task<List<ConditionDistributionDto>> GetConditionDistributionAsync(Guid userId, CancellationToken cancellationToken = default);
}
