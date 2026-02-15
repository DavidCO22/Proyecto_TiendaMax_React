import {useEffect, useState } from "react"
import { GetAllCategories , RemoveCategory, addNewCategory } from "../services/ProductsService"
import CategoryCard from "../components/Cards/CategoryCards"
import "./MainProductStyles.css"
import { useAuth } from "../auth/useAuth"
import Popup1 from "../components/Popup/Popup1"
import { useNavigate } from "react-router-dom"


export default function MainProductPage() {

    const {user,verifyUser} = useAuth()
    const navigate = useNavigate()
    const [open1,setOpen1] = useState(false)
    const [categotyInfo,setCategoryInfo] = useState({id:"",name:""})
    const [categoryList,setCategoryList] = useState([])
    const [category,setCategory] = useState("")
    const [segurityWindow,setSegurityWindow] = useState(false)
    const [segurityPasword,setSegurityPassword] = useState("")
    const [errorMessage,setErrorMessage] = useState("")
    const [removeWindow,setRemoveWindow] = useState(false)
    const [reload,setReload] = useState(false)


        


    const categoryAction = (link)=>{
        navigate(`/products/${link}`)   
    }

    const openCategoryWindow = ()=>{
        setOpen1(true)
    }

    const openRemoveWindow = (item) => {
        setCategoryInfo(item)
        setRemoveWindow(true)
        console.log(categotyInfo.name)
    }

    const errorMessageFunc = (message) => {
        setErrorMessage(message)

        setTimeout(() =>{
            setErrorMessage("")
        },10000)
    }

    const closeNewCategoryButton = () => {
        setOpen1(false)
        setSegurityWindow(false)
        setSegurityPassword("")
        setCategory("")
    }

    const closePasswordCategory = () => {
        setSegurityPassword("")
        setSegurityWindow(false)
        setRemoveWindow(false)
    }

    const addCategory = async(e) => {
        e.preventDefault()
        try{
            console.log("entro")
            await verifyUser(user?.name,segurityPasword)
            await addNewCategory(category)
            setReload(!reload)
            closeNewCategoryButton()
        }
        catch(err){
            console.log("error: "+err)
            if(err.response.status == 401 || err.response.status == 403){
                errorMessageFunc("Contraseña incorrecta o usuario no autorizado")
            }
            else if(err.response.status == 409){
                errorMessageFunc("Nombre de categoria ya existente")
            }
            else{
                errorMessageFunc("Problema de conexion")
            }
            
        }
    }

    const RemoveFunc = async(e) => {
        e.preventDefault()
        try{
            console.log("entro")
            await verifyUser(user?.name,segurityPasword)
            await RemoveCategory(categotyInfo.id)
            setReload(!reload)
            closePasswordCategory()
        }
        catch(err){
            console.log("error en RemoveFunc : "+err)
            if(err.response.status == 401 || err.response.status == 403){
                errorMessageFunc("Contraseña incorrecta o usuario no autorizado")
            }
            else{
                errorMessageFunc("Problema de conexion")
            }

        }
        
    }


    useEffect(()=>{
        const GetCategories = async()=>{
            const categories = await GetAllCategories()
            setCategoryList(categories.data.data)
            console.log("cosa:", categories.data.data)
        }
        GetCategories()
    },[reload])

    return(

        <div className="categoryMenu">

            <h1 className="title">Encuentra Productos de Todas las Variedades!</h1>

            <div className="cards">
                {categoryList.map((item)=>(
                    <CategoryCard key={item.name} funct={()=>categoryAction(item.name)} admin={user?.role=="Admin"} removeAction={()=>openRemoveWindow(item)} item={item} />
                ))}
                {user?.role=="Admin" && 
                    <CategoryCard funct={openCategoryWindow} addButton={true}  admin={user.role=="Admin"} item={{image:"add.png"}} name="" />
                }
            </div>

            {open1 && <Popup1
                    submitFunc={null}
                    exitFunc={closeNewCategoryButton}
                    titlePopup={"AGREGAR NUEVA CATEGORIA"}
                    errorPopup={errorMessage}
                    inputType={'text'}
                    inputPlaceholder={'Nombre Categoria'}
                    inputValue={category}
                    setInputValue={setCategory}
                    redButtonFunc={closeNewCategoryButton}
                    redButtonText={'Cerrar'}
                    greenButtonDisable={category==""}
                    greenButtonType={"button"}
                    greenButtonText={"Agregar"}
                    greenButtonFunc={()=>setSegurityWindow(true)}
            />}

            {segurityWindow && <Popup1
                submitFunc={addCategory}
                exitFunc={closeNewCategoryButton}
                titlePopup={`SE AGREGARA LA CATEGORIA : ${category.toUpperCase()}`}
                errorPopup={errorMessage}
                inputType={'password'}
                inputPlaceholder={'Contraseña'}
                inputValue={segurityPasword}
                setInputValue={setSegurityPassword}
                redButtonFunc={closePasswordCategory}
                redButtonText={'atras'}
                greenButtonDisable={segurityPasword==""}
                greenButtonType={"submit"}
                greenButtonText={"aceptar"}
                greenButtonFunc={null} 
            />}

            {removeWindow && <Popup1
                submitFunc={RemoveFunc}
                exitFunc={closePasswordCategory}
                titlePopup={`Deseas eliminar la categoria : ${categotyInfo.name}`}
                errorPopup={errorMessage} 
                inputType={'password'}
                inputPlaceholder={"Contraseña"}
                inputValue={segurityPasword}
                setInputValue={setSegurityPassword}
                redButtonFunc={closePasswordCategory}
                redButtonText={"cancelar"}
                greenButtonDisable={segurityPasword==""}
                greenButtonType={"submit"}
                greenButtonText={"aceptar"}
                greenButtonFunc={null}
            />}

        </div>
    )

}