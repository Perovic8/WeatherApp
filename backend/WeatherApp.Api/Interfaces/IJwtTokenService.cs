using WeatherApp.Api.Entities;

namespace WeatherApp.Api.Interfaces;

public interface IJwtTokenService
{
    string GenerateToken(ApplicationUser user);
}
