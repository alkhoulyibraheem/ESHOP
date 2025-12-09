using API.DTOs;
using API.Extantions;
using core.Entities;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using StackExchange.Redis;

namespace API.Controllers;

public class AccountController(SignInManager<AppUser> signInManager) : BaseAPIController
{
    [HttpPost("register")]
    public async Task<ActionResult> Register(Register registerDTO)
    {
        var user = new AppUser
        {
            FirstName = registerDTO.FirstName,
            LasttName = registerDTO.LastName,
            Email = registerDTO.Email,
            UserName = registerDTO.Email
        };

        var result = await signInManager.UserManager.CreateAsync(user, registerDTO.Password);
        await signInManager.UserManager.AddToRoleAsync(user, "member");

        if (!result.Succeeded)
        {
            foreach (var error in result.Errors)
            {
                ModelState.AddModelError(error.Code, error.Description);
            }
            return ValidationProblem();
        }

        return Ok();
    }

    
    [Authorize]
    [HttpGet("logout")]
    public async Task<ActionResult> Logout()
    {
        await signInManager.SignOutAsync();

        return NoContent();
    }

    [HttpGet("user-info")]
    public async Task<ActionResult> GetUserInfo()
    {
        if (User.Identity?.IsAuthenticated == false) return NoContent();

        var user = await signInManager.UserManager.GetUserByEmail(User);
        if (user == null) return Unauthorized();

        return Ok(new
        {
            user.FirstName,
            user.LasttName,
            user.Email,
            Address = user.Address.ToDTO(),
            Roles = await signInManager.UserManager.GetRolesAsync(user)
        });
    }

    [HttpGet("auth-status")]
    public ActionResult GetAuthState()
    {
        return Ok(new { IsAuthenticated = User.Identity?.IsAuthenticated ?? false });
    }

    [Authorize]
    [HttpPost("address")]
    public async Task<ActionResult<Address>> CreateOrUpdateAddress(AddresDTO addressDTO)
    {
        var user = await signInManager.UserManager.GetUserByEmailWithAddress(User);

        if (user.Address == null)
        {
            user.Address = addressDTO.ToEntity();
        }
        else
        {
            user.Address.UpdateFromDTO(addressDTO);
        }
        var result = await signInManager.UserManager.UpdateAsync(user);

        if (!result.Succeeded) return BadRequest("Problem updating address");

        return Ok(user.Address.ToDTO());
    }


}
