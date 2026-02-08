using Microsoft.EntityFrameworkCore;
using WeatherApp.Api.DbContext;
using WeatherApp.Api.Interfaces;
using WeatherApp.Api.Entities;

namespace WeatherApp.Api.Services;

public sealed class SearchService : ISearchService
{
    private readonly AppDbContext _db;

    public SearchService(AppDbContext db)
    {
        _db = db;
    }

    public async Task SaveSearchAsync(Search search, CancellationToken cancellationToken = default)
    {
        _db.Searches.Add(search);
        await _db.SaveChangesAsync(cancellationToken);
    }

    public async Task<List<Search>> GetHistoryForUserAsync(Guid userId, CancellationToken cancellationToken = default)
    {
        return await _db.Searches
            .Where(s => s.UserId == userId)
            .OrderByDescending(s => s.SearchedAtUtc)
            .ToListAsync(cancellationToken);
    }
}
