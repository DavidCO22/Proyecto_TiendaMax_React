using System.ComponentModel.DataAnnotations;

public class ProductUpdateDto
{
    [Required]
    [MaxLength(100)]
    public string Name { get; set; }

    [Range(0, 1000000)]
    public decimal Price { get; set; }
    public string Description { get; set; }
    public int Stock { get; set; }

    public int CategoriaId { get; set; }

    public bool IsActive { get; set; }
}
