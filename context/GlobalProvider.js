import { createContext, useContext, useEffect, useState } from "react";
import { getCurrentUser } from "../app/lib/appWrite";
const GlobalContext = createContext();
export const useGlobalContext = () => useContext(GlobalContext);
export const GlobalProvider = ({children}) => {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
const [user, setUser] = useState(null);
const [isLoading, setIsLoading] = useState(false);
useEffect(() => getCurrentUser().then((resp)=>{
    setIsLoading(true);
    if(resp){
        setIsLoggedIn(true);
        setUser(resp);
    }
    else{
        setIsLoggedIn(false);
        setUser(null);
    }
}).catch((error)=>{
    setIsLoggedIn(false);
}).finally(()=>{
    setIsLoading(false);
}),[])
return (
    <GlobalContext.Provider
    value={{
        isLoggedIn,
        user,
        isLoading,
        setUser,
        setIsLoggedIn
    }}>
    {children}
    </GlobalContext.Provider>
)
}
export default GlobalProvider;