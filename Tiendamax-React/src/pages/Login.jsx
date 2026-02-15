import { useAuth } from "../auth/useAuth"
import { useState } from "react"
import { useNavigate } from "react-router-dom"
import "./LoginStyles.css"

function Login() {

    const {login} = useAuth()
    const navigate = useNavigate()

    const [username , setUsername] = useState('')
    const [password , setPassword] = useState('')
    const [show, setShow] = useState(false)

    const errorMessage = () => {
        setShow(true)

        setTimeout(() =>{
            setShow(false)
        },10000)
    }

    const logueo = async (e) => {
        e.preventDefault()
        try{
            await login(username, password)
            navigate("/")
        }
        catch(err){
            errorMessage()
            console.error("Usuario o contraseña incorrectos")
        }
       
    }

    return(
        <div className="login-container">
            <form className="login-form" onSubmit={logueo}>
                <h2 className="login-tittle">Login</h2>
                {show && 
                <p><span>Usuario o contrasena incorrecto</span></p>
                }
                
                <input
                    placeholder="Usuario"
                    value={username}
                    onChange={e => setUsername(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                />

                <button className="log-button" type="submit">
                    Login
                </button>
            </form>
        </div>
    )
}

export default Login
