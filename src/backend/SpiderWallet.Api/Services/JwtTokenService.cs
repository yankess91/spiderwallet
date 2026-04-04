using SpiderWallet.Application;

namespace SpiderWallet.Infrastructure;

public class JwtTokenService : ITokenService
{
    public AuthResponse CreateTokens(Guid userId, string email)
    {
        // Placeholder: implement JWT + refresh rotation with signing key and claims.
        return new AuthResponse(
            $"access-{userId}",
            $"refresh-{Guid.NewGuid()}",
            DateTimeOffset.UtcNow.AddMinutes(15));
    }
}
