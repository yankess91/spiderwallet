using FluentAssertions;
using SpiderWallet.Infrastructure;

namespace SpiderWallet.Tests;

public class SecurityTests
{
    [Fact]
    public void Argon2Hasher_Should_Verify_ValidPassword()
    {
        var hasher = new Argon2PasswordHasher();
        var hash = hasher.Hash("MyStrongPass!123");

        hasher.Verify("MyStrongPass!123", hash).Should().BeTrue();
        hasher.Verify("wrong", hash).Should().BeFalse();
    }
}
