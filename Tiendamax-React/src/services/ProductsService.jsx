import api from "../api/axios";

export const GetAllProductsCategory = async(page,pageSize,categoriaId,search) =>{
    const result = await api.get("Productos",{
        params:{
            Page:page,
            PageSize:pageSize,
            CategoriaId:categoriaId,
            Search:search
        }
    })
    return result
}

export const GetAllCategories = async() => {
    const result = await api.get("Productos/categoria")
    return result
}

export const GetCategoryByName = async(name) => {
    const result = await api.get(`Productos/categoria/${name}`)
    return result
}

export const addNewCategory = async(name)=>{
    const result = await api.post("Productos/categoria",
        {
          name
        }
    )
}

export const addNewProduct = async(name,price,stock,categoriaId,image)=>{
    const result = await api.post("Productos",{
        name:name,
        price:price,
        stock:stock,
        categoriaId:categoriaId,
        image:image
    })
}

export const RemoveCategory = async(id)=>{
    const result = await api.delete(`Productos/categoria/${id}`)
}