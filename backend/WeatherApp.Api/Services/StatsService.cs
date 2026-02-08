using Microsoft.EntityFrameworkCore;
using WeatherApp.Api.DbContext;
using WeatherApp.Api.DtoModels;
using WeatherApp.Api.Interfaces;

namespace WeatherApp.Api.Services;

public sealed class StatsService : IStatsService
{
    private readonly AppDbContext _db;

    public StatsService(AppDbContext db)
    {
        _db = db;
    }

    public async Task<List<TopCityDto>> GetTopCitiesAsync(Guid userId, CancellationToken cancellationToken = default)
    {
        return await _db.Searches
            .Where(s => s.UserId == userId)
            .GroupBy(s => s.City)
            .Select(g => new TopCityDto { City = g.Key, Count = g.Count() })
            .OrderByDescending(x => x.Count)
            .Take(3)
            .ToListAsync(cancellationToken);
    }

    public async Task<List<LatestSearchDto>> GetLatestSearchesAsync(Guid userId, CancellationToken cancellationToken = default)
    {
        return await _db.Searches
            .Where(s => s.UserId == userId)
            .OrderByDescending(s => s.SearchedAtUtc)
            .Take(3)
            .Select(s => new LatestSearchDto
            {
                City = s.City,
                SearchedAtUtc = s.SearchedAtUtc,
                SummaryConditionCategory = s.SummaryConditionCategory,
                SummaryConditionText = s.SummaryConditionText,
                SummaryTemperatureC = s.SummaryTemperatureC
            })
            .ToListAsync(cancellationToken);
    }

    public async Task<List<ConditionDistributionDto>> GetConditionDistributionAsync(Guid userId, CancellationToken cancellationToken = default)
    {
        return await _db.Searches
            .Where(s => s.UserId == userId)
            .GroupBy(s => s.SummaryConditionCategory)
            .Select(g => new ConditionDistributionDto { ConditionCategory = g.Key, Count = g.Count() })
            .OrderByDescending(x => x.Count)
            .ToListAsync(cancellationToken);
    }
}
