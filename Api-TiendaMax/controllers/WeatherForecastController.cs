using Microsoft.AspNetCore.Mvc;

namespace PrimeraApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class WeatherForecastController : ControllerBase
{
    [HttpGet]
    public IActionResult Get()
    {
        return Ok(new[]
        {
            "Funciona",
            "Swagger",
            "Perfecto"
        });
    }
}
