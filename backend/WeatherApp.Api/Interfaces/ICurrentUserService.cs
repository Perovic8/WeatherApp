namespace WeatherApp.Api.Interfaces;

public interface ICurrentUserService
{
    Guid? GetUserId();
}
