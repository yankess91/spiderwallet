namespace SpiderWallet.Application;

public record RegisterRequest(string Email, string Password);
public record LoginRequest(string Email, string Password);
public record AuthResponse(string AccessToken, string RefreshToken, DateTimeOffset ExpiresAt);

public record TransactionDto(
    Guid Id,
    string Type,
    decimal Amount,
    string Description,
    DateOnly Date,
    string Category,
    IEnumerable<string> Tags);

public record CreateIncomeRequest(
    string IncomeType,
    string ScheduleType,
    decimal Amount,
    string Description,
    DateOnly Date,
    string Category,
    IEnumerable<string> Tags,
    decimal? TaxRate);

public record CreateExpenseRequest(
    string ExpenseType,
    string ScheduleType,
    decimal Amount,
    string Description,
    DateOnly Date,
    string Category,
    IEnumerable<string> Tags);

public record DashboardStatsDto(
    decimal TotalIncome,
    decimal TotalExpense,
    decimal Balance,
    decimal RecurringCostShare,
    decimal SavingsShare,
    IEnumerable<string> TopCategories);

public interface IPasswordHasher
{
    string Hash(string password);
    bool Verify(string password, string hash);
}

public interface ITokenService
{
    AuthResponse CreateTokens(Guid userId, string email);
}

public interface IFieldEncryptionService
{
    byte[] Encrypt(string plaintext);
    string Decrypt(byte[] ciphertext);
    string ComputeBlindIndex(string value);
}
