using Microsoft.AspNetCore.Mvc;
using SpiderWallet.Application;
using SpiderWallet.Domain;
using SpiderWallet.Infrastructure;

namespace SpiderWallet.Api.Controllers;

[ApiController]
[Route("api/v1/auth")]
public class AuthController : ControllerBase
{
    private readonly AppDbContext _db;
    private readonly IPasswordHasher _passwordHasher;
    private readonly ITokenService _tokenService;

    public AuthController(AppDbContext db, IPasswordHasher passwordHasher, ITokenService tokenService)
    {
        _db = db;
        _passwordHasher = passwordHasher;
        _tokenService = tokenService;
    }

    [HttpPost("register")]
    public async Task<IActionResult> Register(RegisterRequest request)
    {
        var user = new User
        {
            Email = request.Email.Trim().ToLowerInvariant(),
            PasswordHash = _passwordHasher.Hash(request.Password),
            EmailConfirmationToken = Guid.NewGuid().ToString("N")
        };

        _db.Users.Add(user);
        await _db.SaveChangesAsync();

        return Accepted(new { message = "Sprawdź e-mail i potwierdź konto." });
    }

    [HttpPost("confirm-email")]
    public async Task<IActionResult> ConfirmEmail([FromQuery] string token)
    {
        var user = _db.Users.FirstOrDefault(x => x.EmailConfirmationToken == token);
        if (user is null) return BadRequest();
        user.EmailConfirmed = true;
        user.EmailConfirmationToken = string.Empty;
        await _db.SaveChangesAsync();
        return Ok();
    }

    [HttpPost("login")]
    public IActionResult Login(LoginRequest request)
    {
        var user = _db.Users.FirstOrDefault(x => x.Email == request.Email.Trim().ToLowerInvariant());
        if (user is null || !_passwordHasher.Verify(request.Password, user.PasswordHash) || !user.EmailConfirmed)
            return Unauthorized();

        return Ok(_tokenService.CreateTokens(user.Id, user.Email));
    }
}
