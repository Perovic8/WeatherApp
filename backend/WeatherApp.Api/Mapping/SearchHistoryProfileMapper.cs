using AutoMapper;
using WeatherApp.Api.DtoModels;
using WeatherApp.Api.Entities;

namespace WeatherApp.Api.Mapping;

public class SearchHistoryProfile : Profile
{
    public SearchHistoryProfile()
    {
        CreateMap<Search, SearchHistoryItemDto>();
    }
}
