using System.ComponentModel.DataAnnotations;

namespace API.DTOs;

public class AddresDTO
{
    [Required]
    public  string Line1 { get; set; } = string.Empty;
    public string? Line2 { get; set; }
    [Required]
    public  string city { get; set; } = string.Empty;
    [Required]
    public  string country { get; set; } = string.Empty;

}
