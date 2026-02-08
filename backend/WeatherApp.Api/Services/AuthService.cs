using System.Security.Claims;
using Microsoft.AspNetCore.Identity;
using WeatherApp.Api.Dto;
using WeatherApp.Api.DtoModels;
using WeatherApp.Api.Interfaces;
using WeatherApp.Api.Entities;

namespace WeatherApp.Api.Services;

public sealed class AuthService : IAuthService
{
    private readonly UserManager<ApplicationUser> _userManager;
    private readonly IJwtTokenService _jwtTokenService;

    public AuthService(UserManager<ApplicationUser> userManager, IJwtTokenService jwtTokenService)
    {
        _userManager = userManager;
        _jwtTokenService = jwtTokenService;
    }

    public async Task<(AuthResult? Success, IReadOnlyList<string>? Errors)> RegisterAsync(RegisterRequestDto request, CancellationToken cancellationToken = default)
    {
        var user = new ApplicationUser
        {
            UserName = request.Email,
            Email = request.Email
        };
        var result = await _userManager.CreateAsync(user, request.Password);
        if (!result.Succeeded)
            return (null, result.Errors.Select(e => e.Description!).ToList());

        var token = _jwtTokenService.GenerateToken(user);
        return (new AuthResult { User = new AuthResponseDto { Email = user.Email ?? request.Email }, Token = token }, null);
    }

    public async Task<AuthResult?> LoginAsync(LoginRequestDto request, CancellationToken cancellationToken = default)
    {
        var user = await _userManager.FindByEmailAsync(request.Email);
        if (user == null)
            return null;

        var valid = await _userManager.CheckPasswordAsync(user, request.Password);
        if (!valid)
            return null;

        var token = _jwtTokenService.GenerateToken(user);
        return new AuthResult { User = new AuthResponseDto { Email = user.Email ?? request.Email }, Token = token };
    }

    public AuthResponseDto? GetCurrentUser(ClaimsPrincipal user)
    {
        var email = user.FindFirst(ClaimTypes.Email)?.Value ?? user.FindFirst("email")?.Value;
        if (string.IsNullOrEmpty(email))
            return null;
        return new AuthResponseDto { Email = email };
    }
}
