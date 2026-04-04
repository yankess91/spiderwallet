using Microsoft.AspNetCore.RateLimiting;
using Serilog;
using SpiderWallet.Application;
using SpiderWallet.Infrastructure;
using SpiderWallet.Api.Middleware;

var builder = WebApplication.CreateBuilder(args);

builder.Host.UseSerilog((ctx, cfg) => cfg.ReadFrom.Configuration(ctx.Configuration));

builder.Services.AddInfrastructure(builder.Configuration);
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();
builder.Services.AddScoped<ITokenService, JwtTokenService>();
builder.Services.AddRateLimiter(opts =>
{
    opts.AddFixedWindowLimiter("auth", x =>
    {
        x.PermitLimit = 5;
        x.Window = TimeSpan.FromMinutes(1);
    });
});

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseSerilogRequestLogging();
app.UseHttpsRedirection();
app.UseRateLimiter();
app.UseMiddleware<SecureHeadersMiddleware>();
app.MapControllers();

app.Run();
