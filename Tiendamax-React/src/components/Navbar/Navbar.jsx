import { useNavigate , NavLink , useLocation } from "react-router-dom";
import { useAuth } from "../../auth/useAuth";
import "./NavbarStyles.css"
import { useState , useRef , useEffect} from "react";

export function Navbar(){
    const location = useLocation()
    const userMenuRef = useRef(null)
    const mobileMenuRef = useRef(null)
    const navigate = useNavigate()
    const {user,logout} = useAuth()
    const [open, setOpen] = useState(false)
    const [mobileButtonOpen, setMobileButtonOpen] = useState(false)
    const links = [
        {to:"/categorias",label:"Productos"},
        {to:"/a",label:"Relleno"},
        {to:"/b",label:"Otro Relleno"},
        {to:"/c",label:"otro mas"},]


    

    const salir = async () => {
        await logout()
        navigate("/login")
    }


    useEffect(() => {

        function handleClickOutside(e) {

        if (
            userMenuRef.current &&
            !userMenuRef.current.contains(e.target)
        ) {
            setOpen(false)
        }

        if (
            mobileMenuRef.current &&
            !mobileMenuRef.current.contains(e.target)
        ) {
            setMobileButtonOpen(false)
        }

        }

        document.addEventListener("click", handleClickOutside)

        return () => {
        document.removeEventListener("click", handleClickOutside)
        }

    }, [])


    useEffect(() => {

        document.body.style.overflow = mobileButtonOpen
        ? "hidden"
        : "auto"

    }, [mobileButtonOpen])



    return(
        <nav className="navbar">
            <button onClick={()=>{navigate("/")}} className="image-logo">
                <img  src="http://localhost:5179/tiendamax/tiendamaxLogo.png" alt="" />
            </button>
            
            <div className="nav-links">
                {links.map((link) => (
                    <NavLink key={link.label} className={({isActive})=>isActive?"navLink active":"navLink"} to={link.to} >{link.label}</NavLink>
                ))}
            </div>
            <button ref={mobileMenuRef} className="nav-mobile-button" onClick={()=>{setMobileButtonOpen(!mobileButtonOpen)}}>☰</button>
            {mobileButtonOpen &&
                <div className="nav-mobile-links">
                    {links.map((link) => (
                        <NavLink key={link.label} className={({isActive})=>isActive?"navLink active":"navLink"} to={link.to} >{link.label}</NavLink>
                    ))}
                </div>
            }
            {location.pathname !== "/login" &&
            <div ref={userMenuRef} className="nav-login">
                {user? 
                    <button onClick={()=>{setOpen(!open)}}  className="log-button" >{user.name}</button> :
                    <button  className="log-button" onClick={()=>{navigate("/login")}}>Ingresar</button>
                }
            </div>}
            {open && 
                <div  className="nav-user-options">
                    <button  href="/">opciones</button>
                    {user.role === "Admin" && <button onClick={()=>navigate("/admin")}>Admin Config</button>}
                    <button onClick={salir}>Cerrar Sesión</button>
                </div>
            }
            
        </nav>
        
    )

}