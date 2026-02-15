import { createContext, useEffect, useState, useRef } from "react"
import api from "../api/axios"
import { jwtDecode } from "jwt-decode"
import { setupInterceptors } from "../api/setupInterceptors"


export const AuthContext = createContext(null)

export function AuthProvider({ children }) {

    const [accessToken, setAccessToken] = useState(null)
    const tokenRef = useRef(null)
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)
        
    useEffect(() => {

        const refresh = async () => {
            try{
                const response = await api.post("/auth/refresh",{},{withCredentials: true})
                setAccessToken(response.data.accessToken)
                setUser(jwtDecode(response.data.accessToken))
                tokenRef.current = response.data.accessToken
            }
            catch(err){
                setAccessToken(null)
                setUser(null)
            }
            finally{
                setLoading(false)
            }
        }

        refresh()

    },[])

    useEffect(() => {

        setupInterceptors(api, () => tokenRef.current,logout)

    }, [])



    // LOGIN -> se duplica el token? aqui se crea pero al cambiar de pagina se aplica el refresh y vuelve a crear otro token?
    const login = async (username, password) => {
    
        const response = await api.post("/auth/login", 
        {
            username,
            password
        },
        {withCredentials: true})

        setAccessToken(response.data.accessToken)
        setUser(jwtDecode(response.data.accessToken))
        tokenRef.current = response.data.accessToken
    }

    // LOGOUT
    const logout = async () => {

        await api.post("/auth/logout")

        setUser(null)
        setAccessToken(null)
    }

    const secreto = async () => {
        const response = await api.get("/auth/secreto")
        return response.data
    }

    const verifyUser = async (username,password) => {
        await api.post("/auth/verify",{
            username,
            password
        },{withCredentials: true})
    }

    const isAuthenticated = !!accessToken


    return (
        <AuthContext.Provider value={{
        login,
        logout,
        secreto,
        verifyUser,
        accessToken,
        user,
        isAuthenticated
        }}>
        {children}
        </AuthContext.Provider>
    )
}
