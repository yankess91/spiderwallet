using System.Security.Cryptography;
using System.Text;
using Konscious.Security.Cryptography;
using SpiderWallet.Application;

namespace SpiderWallet.Infrastructure;

public class Argon2PasswordHasher : IPasswordHasher
{
    public string Hash(string password)
    {
        var salt = RandomNumberGenerator.GetBytes(16);
        var argon2 = new Argon2id(Encoding.UTF8.GetBytes(password))
        {
            Salt = salt,
            DegreeOfParallelism = 8,
            Iterations = 4,
            MemorySize = 1024 * 64
        };
        var hash = argon2.GetBytes(32);
        return $"{Convert.ToBase64String(salt)}:{Convert.ToBase64String(hash)}";
    }

    public bool Verify(string password, string hash)
    {
        var parts = hash.Split(':');
        if (parts.Length != 2) return false;

        var salt = Convert.FromBase64String(parts[0]);
        var expectedHash = Convert.FromBase64String(parts[1]);

        var argon2 = new Argon2id(Encoding.UTF8.GetBytes(password))
        {
            Salt = salt,
            DegreeOfParallelism = 8,
            Iterations = 4,
            MemorySize = 1024 * 64
        };

        var computedHash = argon2.GetBytes(32);
        return CryptographicOperations.FixedTimeEquals(computedHash, expectedHash);
    }
}

public class FieldEncryptionService : IFieldEncryptionService
{
    private readonly byte[] _key;

    public FieldEncryptionService(string keyBase64)
    {
        _key = Convert.FromBase64String(keyBase64);
    }

    public byte[] Encrypt(string plaintext)
    {
        var nonce = RandomNumberGenerator.GetBytes(12);
        var plaintextBytes = Encoding.UTF8.GetBytes(plaintext);
        var ciphertext = new byte[plaintextBytes.Length];
        var tag = new byte[16];

        using var aes = new AesGcm(_key);
        aes.Encrypt(nonce, plaintextBytes, ciphertext, tag);

        return nonce.Concat(tag).Concat(ciphertext).ToArray();
    }

    public string Decrypt(byte[] blob)
    {
        var nonce = blob.Take(12).ToArray();
        var tag = blob.Skip(12).Take(16).ToArray();
        var ciphertext = blob.Skip(28).ToArray();
        var plaintext = new byte[ciphertext.Length];

        using var aes = new AesGcm(_key);
        aes.Decrypt(nonce, ciphertext, tag, plaintext);

        return Encoding.UTF8.GetString(plaintext);
    }

    public string ComputeBlindIndex(string value)
    {
        using var hmac = new HMACSHA256(_key);
        var hash = hmac.ComputeHash(Encoding.UTF8.GetBytes(value));
        return Convert.ToHexString(hash);
    }
}
