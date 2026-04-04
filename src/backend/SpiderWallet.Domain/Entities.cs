namespace SpiderWallet.Domain;

public enum TransactionScheduleType { OneTime, Recurring, Range }
public enum IncomeType { Standard, Business, Gift, Reimbursement }
public enum ExpenseType { Standard, Savings }
public enum RetirementType { IKE, IKZE }

public abstract class AuditableEntity
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public DateTimeOffset CreatedAt { get; set; } = DateTimeOffset.UtcNow;
    public DateTimeOffset UpdatedAt { get; set; } = DateTimeOffset.UtcNow;
}

public class User : AuditableEntity
{
    public string Email { get; set; } = string.Empty;
    public string PasswordHash { get; set; } = string.Empty;
    public bool EmailConfirmed { get; set; }
    public string EmailConfirmationToken { get; set; } = string.Empty;
    public ICollection<RefreshToken> RefreshTokens { get; set; } = new List<RefreshToken>();
}

public class RefreshToken : AuditableEntity
{
    public Guid UserId { get; set; }
    public User User { get; set; } = null!;
    public string TokenHash { get; set; } = string.Empty;
    public DateTimeOffset ExpiresAt { get; set; }
    public bool Revoked { get; set; }
}

public class Income : AuditableEntity
{
    public Guid UserId { get; set; }
    public IncomeType IncomeType { get; set; }
    public TransactionScheduleType ScheduleType { get; set; }
    public byte[] AmountCiphertext { get; set; } = Array.Empty<byte>();
    public string AmountBlindIndex { get; set; } = string.Empty;
    public byte[] DescriptionCiphertext { get; set; } = Array.Empty<byte>();
    public DateOnly Date { get; set; }
    public string Category { get; set; } = string.Empty;
    public string Tags { get; set; } = string.Empty;
    public decimal? TaxRate { get; set; }
}

public class Expense : AuditableEntity
{
    public Guid UserId { get; set; }
    public ExpenseType ExpenseType { get; set; }
    public TransactionScheduleType ScheduleType { get; set; }
    public byte[] AmountCiphertext { get; set; } = Array.Empty<byte>();
    public string AmountBlindIndex { get; set; } = string.Empty;
    public byte[] DescriptionCiphertext { get; set; } = Array.Empty<byte>();
    public DateOnly Date { get; set; }
    public string Category { get; set; } = string.Empty;
    public string Tags { get; set; } = string.Empty;
}

public class SavingsSnapshot : AuditableEntity
{
    public Guid UserId { get; set; }
    public decimal SavedAmount { get; set; }
    public decimal SavingsRatePercent { get; set; }
    public int Year { get; set; }
    public int Month { get; set; }
}

public class RetirementContribution : AuditableEntity
{
    public Guid UserId { get; set; }
    public RetirementType Type { get; set; }
    public decimal YearlyGoal { get; set; }
    public decimal ContributedAmount { get; set; }
    public DateOnly ContributionDate { get; set; }
}

public class AuditLog : AuditableEntity
{
    public Guid? UserId { get; set; }
    public string Action { get; set; } = string.Empty;
    public string ResourceType { get; set; } = string.Empty;
    public string MetadataJson { get; set; } = "{}";
}
