using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using WeatherApp.Api.Dto;
using WeatherApp.Api.DtoModels;
using WeatherApp.Api.Interfaces;

namespace WeatherApp.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class WeatherController : ControllerBase
{
    private readonly IWeatherService _weatherService;
    private readonly ICurrentUserService _currentUser;

    public WeatherController(IWeatherService weatherService, ICurrentUserService currentUser)
    {
        _weatherService = weatherService;
        _currentUser = currentUser;
    }

    [HttpGet("current")]
    [ProducesResponseType(typeof(CurrentWeatherDto), StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    [ProducesResponseType(StatusCodes.Status401Unauthorized)]
    [ProducesResponseType(StatusCodes.Status502BadGateway)]
    public async Task<ActionResult<CurrentWeatherDto>> GetCurrent(
        [FromQuery] double lat,
        [FromQuery] double lon,
        CancellationToken cancellationToken)
    {
        var dto = await _weatherService.GetCurrentWeatherAsync(lat, lon, cancellationToken);
        return Ok(dto);
    }

    [HttpGet("forecast")]
    [ProducesResponseType(typeof(ForecastResponseDto), StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    [ProducesResponseType(StatusCodes.Status401Unauthorized)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    [ProducesResponseType(StatusCodes.Status502BadGateway)]
    public async Task<ActionResult<ForecastResponseDto>> GetForecast(
        [FromQuery] string city,
        CancellationToken cancellationToken)
    {
        if (string.IsNullOrWhiteSpace(city))
            return BadRequest(new { message = "City is required." });

        var userId = _currentUser.GetUserId()!.Value;
        var dto = await _weatherService.GetForecastAsync(city, userId, cancellationToken);
        if (dto == null)
            return NotFound(new { message = "City not found." });

        if (dto.Items == null || dto.Items.Count == 0)
            return StatusCode(StatusCodes.Status502BadGateway, new { message = "Forecast returned no data. Please try again later." });

        return Ok(dto);
    }
}
