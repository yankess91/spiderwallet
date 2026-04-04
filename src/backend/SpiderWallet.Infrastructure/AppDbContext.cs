using Microsoft.EntityFrameworkCore;
using SpiderWallet.Domain;

namespace SpiderWallet.Infrastructure;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<User> Users => Set<User>();
    public DbSet<RefreshToken> RefreshTokens => Set<RefreshToken>();
    public DbSet<Income> Incomes => Set<Income>();
    public DbSet<Expense> Expenses => Set<Expense>();
    public DbSet<SavingsSnapshot> SavingsSnapshots => Set<SavingsSnapshot>();
    public DbSet<RetirementContribution> RetirementContributions => Set<RetirementContribution>();
    public DbSet<AuditLog> AuditLogs => Set<AuditLog>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<User>().HasIndex(x => x.Email).IsUnique();
        modelBuilder.Entity<Income>().HasIndex(x => new { x.UserId, x.AmountBlindIndex });
        modelBuilder.Entity<Expense>().HasIndex(x => new { x.UserId, x.AmountBlindIndex });
    }
}
