using PrimeraApi.Models;
using PrimeraApi.Interfaces;
using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Mvc;


namespace PrimeraApi.Services;

public class ProductoService:IProductoService
{

    private readonly AppDbContext _context;
    public ProductoService(AppDbContext context)
    {
        _context = context;
    }


    public async Task<Object> GetAll(ProductQueryDto queryDto)
    {
        var productsQuery = _context.Products.Where(x => x.IsActive).AsQueryable();

        if (queryDto.CategoriaId!=null/* .IsNullOrEmpty(queryDto.CategoriaId) */)
        {
            productsQuery = productsQuery.Where( x => x.CategoriaId == queryDto.CategoriaId);
        }
       
       if (!String.IsNullOrEmpty(queryDto.Search))
        {
            productsQuery = productsQuery.Where( x => x.name.Contains(queryDto.Search));
        }

        var totalItems = await productsQuery.CountAsync();

        var products = await productsQuery
        .Skip((queryDto.Page - 1) * queryDto.PageSize)
        .Take(queryDto.PageSize)
        .ToListAsync();

        return new 
        {
           totalItems,
           queryDto.Page,
           queryDto.PageSize,
           data = products 
        };
    }

    public async Task<Object> GetAllCategories()
    {
        var categories = await _context.Categorias.ToListAsync();
        var totalItems = await _context.Categorias.CountAsync();
        return new
        {
          totalItems,
          data = categories
        };
    }

    public async Task<Producto?> GetById(int id)
    {
        return await _context.Products.FirstOrDefaultAsync(x => x.Id == id);
    }
    public async Task<Categoria> GetCategoriaByName(string name)
    {
        var result = await _context.Categorias.FirstOrDefaultAsync(x => x.Name == name) ?? throw new InvalidOperationException("CATEGORY_NOT_EXISTS");
        return result;
    }
    public async Task<Producto> AddProduct(ProductCreateDto dto)
    {
        var producto = new Producto
        {
            name = dto.Name,
            price = dto.Price,
            Description = dto.Description,
            Stock = dto.Stock,
            CategoriaId = dto.CategoriaId,
            Image=dto.Image
        };
        _context.Products.Add(producto);
        await _context.SaveChangesAsync();

        return producto;
    }

    public async Task<Categoria> AddCategory(CategoryDto dto)
    {
        var exist = await _context.Categorias.AnyAsync(x => x.Name == dto.Name);
        Console.WriteLine("esto es un mensaje con el contenido de exist: " + exist);
        if(exist){
            throw new InvalidOperationException("CATEGORY_EXISTS");
        }
        var categoria = new Categoria
        {
          Name = dto.Name  
        };
        _context.Categorias.Add(categoria);
        await _context.SaveChangesAsync();

        return categoria;
    }

    public async Task<bool> UpdateCategory(int id, CategoryDto dto)
    {
        var category = await _context.Categorias.FindAsync(id);
        if(category is null) return false;

        category.Name = dto.Name;

        await _context.SaveChangesAsync();

        return true;
    }

    public async Task<bool> DeleteCategory(int id)
    {
        var category = await _context.Categorias.FirstOrDefaultAsync(x => x.Id == id);
        if(category is null) 
            return false;

        _context.Categorias.Remove(category);

        await _context.SaveChangesAsync();

        return true;
    }

    public async Task<bool> UpdateProduct(int id, ProductUpdateDto dto)
    {
        var product = await _context.Products.FindAsync(id);
        if (product is null) return false;

        product.name = dto.Name;
        product.price = dto.Price;
        product.Description = dto.Description;
        product.Stock = dto.Stock;
        product.CategoriaId = dto.CategoriaId;
        product.IsActive = dto.IsActive;

        await _context.SaveChangesAsync();
        return true;
    }

    public async Task<bool> DeleteProduct(int id)
    {
        var product = await _context.Products.FindAsync(id);
        if (product is null) return false;

        product.IsActive = false;
        await _context.SaveChangesAsync();

        return true;
    }
}
