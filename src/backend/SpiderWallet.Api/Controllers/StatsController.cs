using Microsoft.AspNetCore.Mvc;
using SpiderWallet.Application;

namespace SpiderWallet.Api.Controllers;

[ApiController]
[Route("api/v1/stats")]
public class StatsController : ControllerBase
{
    [HttpGet("dashboard")]
    public ActionResult<DashboardStatsDto> Dashboard()
    {
        return Ok(new DashboardStatsDto(
            25000,
            17200,
            7800,
            0.44m,
            0.19m,
            new[] { "Mieszkanie", "Transport", "Jedzenie", "Rozrywka", "Inwestycje" }));
    }
}
