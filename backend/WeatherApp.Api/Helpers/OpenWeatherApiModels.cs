using System.Text.Json.Serialization;

namespace WeatherApp.Api.Services;

internal sealed class GeoItem
{
    [JsonPropertyName("name")]
    public string Name { get; set; } = string.Empty;

    [JsonPropertyName("lat")]
    public double Lat { get; set; }

    [JsonPropertyName("lon")]
    public double Lon { get; set; }
}

internal sealed class CurrentWeatherMain
{
    [JsonPropertyName("temp")]
    public double Temp { get; set; }

    [JsonPropertyName("humidity")]
    public int Humidity { get; set; }
}

internal sealed class CurrentWeatherWind
{
    [JsonPropertyName("speed")]
    public double Speed { get; set; }
}

internal sealed class CurrentWeatherCondition
{
    [JsonPropertyName("main")]
    public string Main { get; set; } = string.Empty;

    [JsonPropertyName("description")]
    public string Description { get; set; } = string.Empty;

    [JsonPropertyName("icon")]
    public string Icon { get; set; } = string.Empty;
}

internal sealed class CurrentWeatherResponse
{
    [JsonPropertyName("name")]
    public string Name { get; set; } = string.Empty;

    [JsonPropertyName("main")]
    public CurrentWeatherMain? Main { get; set; }

    [JsonPropertyName("wind")]
    public CurrentWeatherWind? Wind { get; set; }

    [JsonPropertyName("weather")]
    public List<CurrentWeatherCondition> Weather { get; set; } = new();

    [JsonPropertyName("dt")]
    public long Dt { get; set; }
}

internal sealed class ForecastListMain
{
    [JsonPropertyName("temp")]
    public double Temp { get; set; }

    [JsonPropertyName("humidity")]
    public int Humidity { get; set; }
}

internal sealed class ForecastListWind
{
    [JsonPropertyName("speed")]
    public double Speed { get; set; }
}

internal sealed class ForecastListWeather
{
    [JsonPropertyName("main")]
    public string Main { get; set; } = string.Empty;

    [JsonPropertyName("description")]
    public string Description { get; set; } = string.Empty;

    [JsonPropertyName("icon")]
    public string Icon { get; set; } = string.Empty;
}

internal sealed class ForecastListItem
{
    [JsonPropertyName("dt")]
    public long Dt { get; set; }

    [JsonPropertyName("main")]
    public ForecastListMain? Main { get; set; }

    [JsonPropertyName("wind")]
    public ForecastListWind? Wind { get; set; }

    [JsonPropertyName("weather")]
    public List<ForecastListWeather> Weather { get; set; } = new();
}

internal sealed class ForecastCity
{
    [JsonPropertyName("name")]
    public string Name { get; set; } = string.Empty;
}

internal sealed class ForecastResponse
{
    [JsonPropertyName("city")]
    public ForecastCity? City { get; set; }

    [JsonPropertyName("list")]
    public List<ForecastListItem> List { get; set; } = new();
}
