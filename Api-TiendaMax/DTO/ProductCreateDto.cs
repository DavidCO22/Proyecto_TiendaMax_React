using System.ComponentModel.DataAnnotations;

public class ProductCreateDto
{
    [Required]
    [MaxLength(100)]
    public string Name { get; set; }

    [Range(0, 10000000)]
    public decimal Price { get; set; }
    public string Description { get; set; }

    public int Stock { get; set; }

    [Required]
    public int CategoriaId { get; set; }
    [Required]
    [MaxLength(100)]
    public string Image {get;set;}
}
