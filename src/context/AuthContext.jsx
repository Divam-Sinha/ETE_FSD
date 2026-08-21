import { createContext, useContext, useEffect, useState } from "react"
import { getCurrentUser } from "../services/authService"

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(
    localStorage.getItem("token")
  )
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const checkAuthentication = async () => {
      const savedToken = localStorage.getItem("token")

      if (!savedToken) {
        setLoading(false)
        return
      }

      try {
        const data = await getCurrentUser(savedToken)

        setUser(data.user)
        setToken(savedToken)
      } catch (error) {
        localStorage.removeItem("token")
        localStorage.removeItem("user")

        setUser(null)
        setToken(null)
      } finally {
        setLoading(false)
      }
    }

    checkAuthentication()
  }, [])

  const login = (userData, userToken) => {
    localStorage.setItem("token", userToken)
    localStorage.setItem(
      "user",
      JSON.stringify(userData)
    )

    setToken(userToken)
    setUser(userData)
  }

  const logout = () => {
    localStorage.removeItem("token")
    localStorage.removeItem("user")

    setToken(null)
    setUser(null)
  }

  const value = {
    user,
    token,
    loading,
    isAuthenticated: !!token && !!user,
    login,
    logout,
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  return useContext(AuthContext)
}