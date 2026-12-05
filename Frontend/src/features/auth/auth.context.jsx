import { createContext,useState } from "react";


export const AuthContext = createContext()
//createContext is used to create a context object 
// which can be used to share data across components 
// without passing props down manually at every level.


export const AuthProvider = ({ children }) => { 

    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)

    


    return (
        <AuthContext.Provider value={{user,setUser,loading,setLoading}} >
            {children}
        </AuthContext.Provider>
    )

    
}