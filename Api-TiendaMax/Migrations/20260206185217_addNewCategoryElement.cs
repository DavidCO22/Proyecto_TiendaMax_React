using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace PrimeraApi.Migrations
{
    /// <inheritdoc />
    public partial class addNewCategoryElement : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "Imgae",
                table: "Categorias",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "Imgae",
                table: "Categorias");
        }
    }
}
