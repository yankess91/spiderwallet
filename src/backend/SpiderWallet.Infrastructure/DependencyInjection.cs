using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using SpiderWallet.Application;

namespace SpiderWallet.Infrastructure;

public static class DependencyInjection
{
    public static IServiceCollection AddInfrastructure(this IServiceCollection services, IConfiguration config)
    {
        services.AddDbContext<AppDbContext>(opt =>
            opt.UseNpgsql(config.GetConnectionString("Postgres")));

        services.AddSingleton<IFieldEncryptionService>(_ =>
            new FieldEncryptionService(config["Security:FieldEncryptionKey"]!));

        services.AddScoped<IPasswordHasher, Argon2PasswordHasher>();
        return services;
    }
}
