using WeatherApp.Api.Entities;

namespace WeatherApp.Api.Interfaces;

public interface ISearchService
{
    Task SaveSearchAsync(Search search, CancellationToken cancellationToken = default);
    Task<List<Search>> GetHistoryForUserAsync(Guid userId, CancellationToken cancellationToken = default);
}
