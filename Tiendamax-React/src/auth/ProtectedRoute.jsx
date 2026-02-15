import { Navigate } from "react-router-dom"
import { useContext, useEffect, useState } from "react"
import { AuthContext } from "./AuthContext"
import api from "../api/axios"

export default function ProtectedRoute({ children }) {

  const { isAuthenticated } = useContext(AuthContext)

  const [checking, setChecking] = useState(true)
  const [allowed, setAllowed] = useState(false)

  useEffect(() => {

    const verifyAuth = async () => {
      try {
        await api.get("/auth/secreto", { withCredentials: true })
        setAllowed(true)
      }
      catch {
        setAllowed(false)
      }
      finally {
        setChecking(false)
      }
    }

    verifyAuth()

  }, [])

  if (checking) {
    return <p>Loading...</p>
  }

  if (!allowed || !isAuthenticated) {
    return <Navigate to="/" replace />
  }

  return children
}

