using System.Security.Claims;
using WeatherApp.Api.Dto;
using WeatherApp.Api.DtoModels;

namespace WeatherApp.Api.Interfaces;

public interface IAuthService
{
    Task<(AuthResult? Success, IReadOnlyList<string>? Errors)> RegisterAsync(RegisterRequestDto request, CancellationToken cancellationToken = default);
    Task<AuthResult?> LoginAsync(LoginRequestDto request, CancellationToken cancellationToken = default);
    AuthResponseDto? GetCurrentUser(ClaimsPrincipal user);
}

public sealed class AuthResult
{
    public AuthResponseDto User { get; init; } = null!;
    public string Token { get; init; } = null!;
}
