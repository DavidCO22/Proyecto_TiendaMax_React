public class User
{
    public int Id { get; set; }

    public string Username { get; set; } = null!;
    public string PasswordHash { get; set; } = null!;

    public string Role { get; set; } = "User";
    public string Area {get; set; } = null!;

    public List<RefreshToken> RefreshTokens { get; set; } = new();
}
