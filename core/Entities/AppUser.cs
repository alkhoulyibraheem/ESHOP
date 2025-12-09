using Microsoft.AspNetCore.Identity;

namespace core.Entities;

public class AppUser : IdentityUser
{
    public string? FirstName { get; set; }
    public string? LasttName { get; set; }
    public Address? Address { get; set; }
}
 