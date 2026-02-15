using PrimeraApi.Models;

namespace PrimeraApi.Interfaces;

public interface IProductoService
{
    Task<Object> GetAll(ProductQueryDto queryDto);
    Task<Producto?> GetById(int id);
    Task<Producto> AddProduct(ProductCreateDto dto);
    Task<bool> UpdateProduct(int id, ProductUpdateDto dto);
    Task<bool> DeleteProduct(int id);
    Task<Categoria> AddCategory(CategoryDto dto);
    Task<bool> UpdateCategory(int id, CategoryDto dto);
    Task<bool> DeleteCategory(int id);
    Task<Object> GetAllCategories();
    Task<Categoria> GetCategoriaByName(string name);
}
