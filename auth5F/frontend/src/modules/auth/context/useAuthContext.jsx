import { createContext, useContext, useState } from "react";

export const AuthContext = createContext()

export function AuthProvider({children}){
    const [user,setUser] = useState(null)
    const [accessToken ,setAccessToken] = useState(null)
return (
    <AuthContext.Provider  value={{user,setUser,accessToken ,setAccessToken}}>
        {children}
        </AuthContext.Provider>
)
}
export function useAuthContext(){
    const context = useContext(AuthContext)
    if(!context){
        throw new Error("useAuth Context must be used with an AuthProvider")
    }
    return context
}