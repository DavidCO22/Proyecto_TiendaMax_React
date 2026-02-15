import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import { GetAllProductsCategory, GetCategoryByName,addNewProduct } from "../../services/ProductsService"
import { useAuth } from "../../auth/useAuth"
import CategoryCard from "../../components/Cards/CategoryCards"
import Popup2 from "../../components/Popup/Popup2"
import Popup1 from "../../components/Popup/Popup1"
import "./productsPageStyles.css"

export default function Products() {

    const {categoryName} = useParams()
    const [products,SetProducts] = useState([])
    const {user,verifyUser} = useAuth()
    const [verifyWindow,setVerifyWindow] = useState(false)
    const [verifyPassword,setVerifyPassword] = useState("")
    const [openCreator,setOpenCreator] = useState(false)
    const [reload,setReload] = useState(false)
    const [pageNumer,setPageNumber] = useState(1)
    const [productData,setProductData] = useState({
        name: {data:"",type:"text",title:"Nombre"},
        price: {data:0,type:"number",title:"Precio"},
        stock: {data:0,type:"number",title:"Cantidad"},
        categoriaId: {data:0,type:"number",title:"Numero de Categoria"},
        image: {data:"",type:"text",title:"Imagen"}

    })
    const [searchTerm,setSearchTerm] = useState("")


    const [errorMessage,setErrorMessage] = useState("")

    const errorMessageFunc = (message) => {
        setErrorMessage(message)

        setTimeout(() =>{
            setErrorMessage("")
        },10000)
    }

    const CloseCreator = () =>{
        setOpenCreator(false)
        setProductData({
        name: {data:"",type:"text",title:"Nombre"},
        price: {data:0,type:"number",title:"Precio"},
        stock: {data:0,type:"number",title:"Cantidad"},
        categoriaId: {data:0,type:"number",title:"Numero de Categoria"},
        image: {data:"",type:"text",title:"Imagen"}
        })

    }

    function CanContinue(){
        var res = false
        Object.keys(productData).map((item)=>{
            if(productData[item].type=="text" && productData[item].data==""){  
                res = true
                return
            }
            else if(productData[item].type=="number" && productData[item].data==0){
                res = true
                return
            }
        })
        return res
    }

    const closeVerify = () =>{
        setVerifyWindow(false)
        setVerifyPassword("")
    }

    const CreateProduct = async(e)=>{
        e.preventDefault()
        try{
            await verifyUser(user?.name,verifyPassword)
            await addNewProduct(productData.name.data,productData.price.data,productData.stock.data,productData.categoriaId.data,productData.image.data)
            setReload(!reload)
            closeVerify()
            CloseCreator()
        }
        catch(err){
            errorMessageFunc("Error al crear el producto : " + err)
        }
    }

    

    useEffect(()=>{
        const getProducts = async()=>{
            const category = await GetCategoryByName(categoryName)
            console.log("category =",category.data.id)
            const result = await GetAllProductsCategory(pageNumer,16,category.data.id,searchTerm)
            console.log(result.data)
            SetProducts(result.data)
        }

        getProducts()
    },[reload,pageNumer,searchTerm])

   
    return(
        
        <div className="productMenu">
            <h1 className="title">Productos {categoryName}</h1>
            <div className="searchBox">
                <input className="searchInput" type="text" placeholder="Buscar producto..." value={searchTerm} onChange={(e)=>setSearchTerm(e.target.value)} />
            </div> 
            <div className="cardsProducts">
                {products?.data?.map((item,index)=>(
                    <CategoryCard key={index} admin={user?.role=="Admin"} item={item} />
                ))}
                {user?.role=="Admin" && 
                    <CategoryCard funct={()=>setOpenCreator(true)} addButton={true}  admin={user.role=="Admin"} item={{image:"add.png"}}/>
                }
            </div>

            <div className="pagination">
                {Array.from({length:Math.ceil(products?.totalItems/products?.pageSize)}).map((_,index)=>(
                    <button key={index+1} disabled={pageNumer==index+1} className={pageNumer==index+1?"paginationButton active":"paginationButton"} onClick={()=>{setPageNumber(index+1);window.scrollTo(0, 0)}}>{index+1}</button>
                ))}
            </div>

            {openCreator && <Popup2
                submitFunc={null}
                exitFunc={CloseCreator}
                titlePopup={"Agregar"}
                errorPopup={errorMessage}
                inputItemList={productData}
                setInputValue={setProductData}
                redButtonFunc={CloseCreator}
                redButtonText={"cancelar"}
                greenButtonDisable={CanContinue()}
                greenButtonType={"button"}
                greenButtonText={"agregar"}
                greenButtonFunc={()=>setVerifyWindow(true)}
            />}

            {verifyWindow && <Popup1
                submitFunc={CreateProduct}
                exitFunc={closeVerify}
                titlePopup={"¿Estas seguro?"}
                errorPopup={errorMessage}
                inputType={"password"}
                inputPlaceholder={"Contraseña"}
                inputValue={verifyPassword}
                setInputValue={setVerifyPassword}
                redButtonFunc={closeVerify}
                redButtonText={"atras"}
                greenButtonDisable={verifyPassword==""}
                greenButtonType={"submit"}
                greenButtonText={"aceptar"}
            />}

        </div>
    )
}