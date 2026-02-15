using Microsoft.AspNetCore.Mvc;
using PrimeraApi.Models;
using PrimeraApi.Interfaces;
using Microsoft.AspNetCore.Authorization;

namespace PrimeraApi.Controllers;

//[Authorize]
[ApiController]
[Route("api/[controller]")]
public class ProductosController : ControllerBase
{

    private readonly IProductoService _service;

    public ProductosController(IProductoService service)
    {
        _service = service;
    }

    [AllowAnonymous]
    [HttpGet]
    public async Task<IActionResult> GetAll([FromQuery] ProductQueryDto queryDto)
    {
        var result = await _service.GetAll(queryDto);
        return Ok(result);
    }

    [AllowAnonymous]
    [HttpGet("categoria")]
    public async Task<IActionResult> GetAllCategories()
    {
        var result = await _service.GetAllCategories();
        return Ok(result);
    }

    [AllowAnonymous]
    [HttpGet("{id}")]
    public async Task<IActionResult> GetById(int id)
        {
            var result = await _service.GetById(id);
            if(result is null) return NotFound();
            return Ok(result);
        }


    [AllowAnonymous]
    [HttpGet("categoria/{name}")]
    public async Task<IActionResult> GetCategoryByName(string name)
    {
        
        try
        {
            var result = await _service.GetCategoriaByName(name);
            return Ok(result);
        }
        catch(InvalidOperationException ex) when (ex.Message == "CATEGORY_NOT_EXISTS")
        {
            
            return Conflict(new ProblemDetails
            {
                Title = "Información invalida",
                Detail = "No existe una categoria con ese nombre",
                Status = StatusCodes.Status409Conflict,
                Type = "https://errors.miapi.com/category-not-exists"
            });
        }
    }


    [Authorize]
    [HttpPost]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> createProduct(ProductCreateDto producto)
        {
            var result = await _service.AddProduct(producto);
            return Ok(result);
        }



    [Authorize]
    [HttpPost("categoria")]
    [Authorize(Roles ="Admin")]
    public async Task<IActionResult> CreateCategory(CategoryDto dto)
    {
        try
        {
            var result = await _service.AddCategory(dto);
            return Ok(result);
        }
        catch (InvalidOperationException ex) when (ex.Message == "CATEGORY_EXISTS")
        {
            return Conflict(new ProblemDetails
            {
                Title = "Información única repetida",
                Detail = "Ya existe una categoría con ese nombre",
                Status = StatusCodes.Status409Conflict,
                Type = "https://errors.miapi.com/category-exists"
            });
        }
        
    }


    [Authorize]
    [HttpPut("{id}")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> UpdateProduct(int id, ProductUpdateDto producto)
        {
            var result = await _service.UpdateProduct(id, producto);
            if (!result) return NotFound();
            return NoContent();
        }


    [Authorize]
    [HttpPut("categoria/{id}")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> UpdateCategory(int id, CategoryDto dto)
        {
            var result = await _service.UpdateCategory(id, dto);
            if (!result) return NotFound();
            return NoContent();
        }

    [Authorize]
    [HttpDelete("{id}")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> DeleteProduct(int id)
        {
            var result = await _service.DeleteProduct(id);
            if(!result) return NotFound();
            return NoContent();
        }

    [Authorize]
    [HttpDelete("categoria/{id}")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> DeleteCategory(int id)
        {
            var result = await _service.DeleteCategory(id);
            if(!result) return NotFound();
            return NoContent();
        }
}
