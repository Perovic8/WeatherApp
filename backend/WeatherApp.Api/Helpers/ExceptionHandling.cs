using System.Net;
using System.Text.Json;
using Microsoft.AspNetCore.Mvc;
using WeatherApp.Api.Services;

namespace WeatherApp.Api.Helpers;

public sealed class ExceptionHandling
{
    private readonly RequestDelegate _next;
    private readonly ILogger<ExceptionHandling> _logger;

    public ExceptionHandling(RequestDelegate next, ILogger<ExceptionHandling> logger)
    {
        _next = next;
        _logger = logger;
    }

    public async Task InvokeAsync(HttpContext context)
    {
        try
        {
            await _next(context);
        }
        catch (Exception ex)
        {
            await HandleExceptionAsync(context, ex);
        }
    }

    private async Task HandleExceptionAsync(HttpContext context, Exception exception)
    {
        _logger.LogError(exception, "Unhandled exception: {Message}", exception.Message);

        var (statusCode, title, detail) = exception switch
        {
            OpenWeatherException ow => ((int)HttpStatusCode.BadGateway, "Weather service unavailable", "Weather service temporarily unavailable. Please try again later."),
            ArgumentException arg => (StatusCodes.Status400BadRequest, "Bad request", arg.Message),
            KeyNotFoundException => (StatusCodes.Status404NotFound, "Not found", "The requested resource was not found."),
            UnauthorizedAccessException => (StatusCodes.Status401Unauthorized, "Unauthorized", "Authentication is required."),
            InvalidOperationException when exception.Message.Contains("not configured", StringComparison.OrdinalIgnoreCase) => (StatusCodes.Status500InternalServerError, "Configuration error", "Server configuration is invalid."),
            _ => (StatusCodes.Status500InternalServerError, "An error occurred", "An unexpected error occurred. Please try again later.")
        };

        context.Response.StatusCode = statusCode;
        context.Response.ContentType = "application/problem+json";

        var problem = new ProblemDetails
        {
            Type = "https://tools.ietf.org/html/rfc7807",
            Title = title,
            Detail = detail,
            Status = statusCode,
            Instance = context.Request.Path
        };

        var json = JsonSerializer.Serialize(problem, new JsonSerializerOptions { PropertyNamingPolicy = JsonNamingPolicy.CamelCase });
        await context.Response.WriteAsync(json);
    }
}
