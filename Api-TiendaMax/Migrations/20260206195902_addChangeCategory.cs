using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace PrimeraApi.Migrations
{
    /// <inheritdoc />
    public partial class addChangeCategory : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.RenameColumn(
                name: "Imgae",
                table: "Categorias",
                newName: "Image");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.RenameColumn(
                name: "Image",
                table: "Categorias",
                newName: "Imgae");
        }
    }
}
