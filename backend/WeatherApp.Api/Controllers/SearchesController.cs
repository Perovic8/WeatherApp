using AutoMapper;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using WeatherApp.Api.DtoModels;
using WeatherApp.Api.Interfaces;

namespace WeatherApp.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class SearchesController : ControllerBase
{
    private readonly ISearchService _searchService;
    private readonly ICurrentUserService _currentUser;
    private readonly IMapper _mapper;

    public SearchesController(ISearchService searchService, ICurrentUserService currentUser, IMapper mapper)
    {
        _searchService = searchService;
        _currentUser = currentUser;
        _mapper = mapper;
    }

    [HttpGet]
    [ProducesResponseType(typeof(IEnumerable<SearchHistoryItemDto>), StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status401Unauthorized)]
    public async Task<ActionResult<IEnumerable<SearchHistoryItemDto>>> GetHistory(CancellationToken cancellationToken)
    {
        var userId = _currentUser.GetUserId()!.Value;
        var searches = await _searchService.GetHistoryForUserAsync(userId, cancellationToken);
        var dtos = _mapper.Map<List<SearchHistoryItemDto>>(searches);
        return Ok(dtos);
    }
}
