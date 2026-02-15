using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Authorization;
using System.Security.Cryptography;

[ApiController]
[Route("api/auth")]
public class AuthController : ControllerBase
{

    private readonly IConfiguration _config;
    private readonly AppDbContext _context;
    private readonly TokenService _tokenService;
    public AuthController(IConfiguration config, AppDbContext context, TokenService tokenService)
    {
        _config = config;
        _context = context;
        _tokenService = tokenService;
    }

    [AllowAnonymous]
    [HttpPost("login")]

    public async Task<IActionResult> Login(LoginDto dto)
    {
        var user = await _context.Users
            .FirstOrDefaultAsync(x => x.Username == dto.Username);

        if (user == null)
            return Unauthorized();

        if (!BCrypt.Net.BCrypt.Verify(dto.Password, user.PasswordHash))
            return Unauthorized();

        // ACCESS TOKEN
        var accessToken = _tokenService.CreateAccessToken(user);

        // REFRESH TOKEN
        var refreshRaw = _tokenService.GenerateRefreshToken();
        var refreshHash = _tokenService.HashToken(refreshRaw);

        var refreshToken = new RefreshToken
        {
            TokenHash = refreshHash,
            Expires = DateTime.UtcNow.AddDays(7),
            UserId = user.Id
        };

        _context.RefreshTokens.Add(refreshToken);
        await _context.SaveChangesAsync();

        // COOKIE
        Response.Cookies.Append("refreshToken", refreshRaw, new CookieOptions
        {
            HttpOnly = true,
            Secure = true,
            SameSite = SameSiteMode.Strict,
            Expires = refreshToken.Expires
        });

        return Ok(new
        {
            accessToken
        });
    }

    [AllowAnonymous]
    [HttpPost("register")]
    public async Task<IActionResult> Register(RegisterDto dto)
    {
        
        var userExists = await _context.Users
            .AnyAsync(x => x.Username == dto.Username);

        if(userExists)
            return BadRequest("El nombre de usuario ya existe");

        var PasswordHash = BCrypt.Net.BCrypt.HashPassword(dto.Password);
        
        var user = new User
        {
            Username = dto.Username,
            PasswordHash = PasswordHash,
            Role = dto.Role,
            Area = dto.Area
        };

        _context.Users.Add(user);
        await _context.SaveChangesAsync();

        return Ok(new { message = "Usuario registrado exitosamente" });
    }

    [HttpPost("refresh")]
    public async Task<IActionResult> Refresh()
    {
        var refreshRaw = Request.Cookies["refreshToken"];

        if(string.IsNullOrEmpty(refreshRaw))
            return Unauthorized("No refresh token provided");
        
        var refreshHash = _tokenService.HashToken(refreshRaw);
        var tokenInDB = await _context.RefreshTokens.Include(x => x.User)
                                                    .FirstOrDefaultAsync(x => x.TokenHash == refreshHash);


        if (tokenInDB == null)
            return Unauthorized("Refresh inválido");

        if (tokenInDB.IsRevoked)
            return Unauthorized("Refresh revocado");

        if (tokenInDB.Expires < DateTime.UtcNow)
            return Unauthorized("Refresh expirado");

        
        // ROTATION
        tokenInDB.IsRevoked = true;
        var newRefreshRaw = _tokenService.GenerateRefreshToken();
        var newRefreshHash = _tokenService.HashToken(newRefreshRaw);

        var newRefresh = new RefreshToken
        {
            TokenHash = newRefreshHash,
            Expires = DateTime.UtcNow.AddDays(7),
            UserId = tokenInDB.UserId
        };

        _context.RefreshTokens.Add(newRefresh);
        await _context.SaveChangesAsync();

        // NUEVA COOKIE
        Response.Cookies.Append("refreshToken", newRefreshRaw, new CookieOptions
        {
            HttpOnly = true,
            Secure = true,
            SameSite = SameSiteMode.Strict,
            Expires = newRefresh.Expires
        });

        // NUEVO ACCESS TOKEN
        var newAccessToken = _tokenService.CreateAccessToken(tokenInDB.User);

        return Ok(new
        {
            accessToken = newAccessToken
        });

    }

    [Authorize]
    [HttpPost("verify")]
    public async Task<IActionResult> VerifyUser(LoginDto dto)
    {
        var user = await _context.Users
            .FirstOrDefaultAsync(x => x.Username == dto.Username);

        if (user == null)
            return Unauthorized();

        if (!BCrypt.Net.BCrypt.Verify(dto.Password, user.PasswordHash))
            return Unauthorized();

        return Ok();
    }

    [Authorize]
    [HttpPost("logout")]
    public async Task<IActionResult> Logout()
    {
        var refreshRaw = Request.Cookies["refreshToken"];

        if (string.IsNullOrEmpty(refreshRaw))
            return Ok();

        var refreshHash = _tokenService.HashToken(refreshRaw);

        var tokenInDb = await _context.RefreshTokens
            .FirstOrDefaultAsync(x => x.TokenHash == refreshHash);

        if (tokenInDb != null)
        {
            tokenInDb.IsRevoked = true;
            await _context.SaveChangesAsync();
        }

        Response.Cookies.Delete("refreshToken");

        return Ok("Logout exitoso");
    }

    [Authorize(Policy = "SoloIT")]
    [HttpGet("secreto")]
    public IActionResult AreaSecreta()
    {
        return Ok("Bienvenido al sistema interno IT");
    }

 


}