using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using WeatherApp.Api.DtoModels;
using WeatherApp.Api.Interfaces;

namespace WeatherApp.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class StatsController : ControllerBase
{
    private readonly IStatsService _statsService;
    private readonly ICurrentUserService _currentUser;

    public StatsController(IStatsService statsService, ICurrentUserService currentUser)
    {
        _statsService = statsService;
        _currentUser = currentUser;
    }

    [HttpGet("top-cities")]
    [ProducesResponseType(typeof(List<TopCityDto>), StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status401Unauthorized)]
    public async Task<ActionResult<List<TopCityDto>>> GetTopCities(CancellationToken cancellationToken = default)
    {
        var userId = _currentUser.GetUserId()!.Value;
        var list = await _statsService.GetTopCitiesAsync(userId, cancellationToken);
        return Ok(list);
    }

    [HttpGet("latest-searches")]
    [ProducesResponseType(typeof(List<LatestSearchDto>), StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status401Unauthorized)]
    public async Task<ActionResult<List<LatestSearchDto>>> GetLatestSearches(CancellationToken cancellationToken = default)
    {
        var userId = _currentUser.GetUserId()!.Value;
        var list = await _statsService.GetLatestSearchesAsync(userId, cancellationToken);
        return Ok(list);
    }

    [HttpGet("condition-distribution")]
    [ProducesResponseType(typeof(List<ConditionDistributionDto>), StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status401Unauthorized)]
    public async Task<ActionResult<List<ConditionDistributionDto>>> GetConditionDistribution(CancellationToken cancellationToken = default)
    {
        var userId = _currentUser.GetUserId()!.Value;
        var list = await _statsService.GetConditionDistributionAsync(userId, cancellationToken);
        return Ok(list);
    }
}
