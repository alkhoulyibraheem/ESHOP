using API.RequesHepler;
using core.Entities;
using core.Interface;
using Microsoft.AspNetCore.Mvc;

namespace API.Controllers;

[Route("api/[controller]")]
[ApiController]
public class BaseAPIController : ControllerBase
{
    protected async Task<ActionResult> createPagination<T>(IGenericRepository<T> repo,
     ISpecification<T> spec, int pageIndex, int pageSize) where T : BaseEntity
    {
        var items = await repo.GetAllWithSpec(spec);
        var count = await repo.CountAsync(spec);
        var pagination = new Pagination<T>(pageIndex, pageSize, count, items);
        return Ok(pagination);

    } 
    
    protected async Task<ActionResult> createPaginations < T ,TDto>(IGenericRepository<T> repo,
     ISpecification<T> spec, int pageIndex, int pageSize , Func<T, TDto> ToDt) where T : BaseEntity, IDtoConvertible
    {
        var items = await repo.GetAllWithSpec(spec);
        var count = await repo.CountAsync(spec);
        var itemsDto = items.Select(ToDt).ToList();
        var pagination = new Pagination<TDto>(pageIndex, pageSize, count, itemsDto);
        return Ok(pagination);
        
    } 
}
