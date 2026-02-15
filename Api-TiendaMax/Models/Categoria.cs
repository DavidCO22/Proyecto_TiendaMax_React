using System.ComponentModel.DataAnnotations;
namespace PrimeraApi.Models;

public class Categoria
{
    
    public int Id {get;set;}

    [Required]
    [MaxLength(50)]
    public String Name {get;set;}
    public String Image {get;set;} = "question-mark.jpg";

    public List<Producto> Productos {get;set;} = new();
}