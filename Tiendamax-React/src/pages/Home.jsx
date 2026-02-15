import { useEffect } from "react"
import { useAuth } from "../auth/useAuth"
import { useNavigate } from "react-router-dom"



function Home(){

    const {user} = useAuth()
    const navigate = useNavigate()

    

    return(
        <div>
            <h1>Home</h1>
            <h2>Bienvenido {user?.name}</h2>
            
        </div>
    )
}

export default Home