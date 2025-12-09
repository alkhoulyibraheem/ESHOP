using core.Entities;
using core.Interface;
using core.Specification;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace API.Controllers
{
    
    public class ProductController(IUnitOfWork Unit) : BaseAPIController
    {
        

        [HttpGet] // api/products
        public async Task<ActionResult<IReadOnlyList<Product>>> GetProducts([FromQuery]ProductSpecParams  productSpecParams)
        {
            var spec = new ProductSpecification(productSpecParams);
            return await createPagination(Unit.Repository<Product>(), spec, productSpecParams.PageIndex, productSpecParams.PageSize);
        }

        [HttpGet("{id:int}")] // api/products/2
        public async Task<ActionResult<Product>> GetProduct(int id)
        {

            var product = await Unit.Repository<Product>().GetByIdAsync(id);
            if (product == null) return NotFound();

            return product; 
        }
        [Authorize(Roles = "admin")]
        [HttpPost] // api/products
        public async Task<ActionResult<Product>> CreateProduct(Product product)
        {
            Unit.Repository<Product>().Add(product);
            if (await Unit.Complete())
            {
                return CreatedAtAction("GetProduct", new { id = product.Id }, product);
            }
            return BadRequest("Product could not be created");
        }
        [Authorize(Roles = "admin")]
        [HttpPut("{id:int}")] // api/products/2
        public async Task<ActionResult> UpdateProduct(int id, Product product)
        {
            if (product.Id != id || !ProductExists(id))
                return BadRequest("Cannot update this product");

            Unit.Repository<Product>().Update(product);
            if (await Unit.Complete())
            {
                return NoContent();
            }
            return BadRequest("Product could not be updated");
        }
        [Authorize(Roles = "admin")]
        [HttpDelete("{id:int}")] // api/products/2
        public async Task<ActionResult> DeleteProduct(int id)
        {
            var product = await Unit.Repository<Product>().GetByIdAsync(id);
            if (product == null) return NotFound();
            Unit.Repository<Product>().Delete(product);
            if (await Unit.Complete())
            {
                return NoContent();
            }
            return BadRequest("Product could not be deleted");
        }

        [HttpGet("Brand")] // api/product/Brand
        public async Task<ActionResult<IReadOnlyList<string>>> GetBrands()
        {
            return Ok(await Unit.Repository<Product>().GetAllWithSpec(new BrandItsSpecification()));
        }

        [HttpGet("Type")] // api/product/Type
        public async Task<ActionResult<IReadOnlyList<string>>> GetTypes()
        {
            return Ok(await Unit.Repository<Product>().GetAllWithSpec(new TypeItsSpecification()));
        }

        private bool ProductExists(int id)
        {
            return Unit.Repository<Product>().Exists(id);
        }
    }
}
