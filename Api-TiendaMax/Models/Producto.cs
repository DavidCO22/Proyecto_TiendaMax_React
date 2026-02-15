using System.ComponentModel.DataAnnotations;
using System.Reflection;

namespace PrimeraApi.Models;

public class Producto
{
    public int Id { get; set; }

    [Required]
    [MaxLength(100)]
    public string name { get; set; } 

    [Range(0,100000000)]
    public decimal price { get; set; }
    
    public int Stock { get; set; }
    public string Description { get; set; }
    [Required]
    public int CategoriaId {get;set;}
    public Categoria Categoria {get;set;}
    public bool IsActive { get; set; } = true;
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    [Required]
    public string Image {set;get;} = "question-mark.jpg";
}
