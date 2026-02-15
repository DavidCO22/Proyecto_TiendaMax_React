public class ProductQueryDto
{
    public int Page { get; set; } = 1;
    public int PageSize { get; set; } = 10;

    public int? CategoriaId { get; set; }
    public string? Search { get; set; }
}