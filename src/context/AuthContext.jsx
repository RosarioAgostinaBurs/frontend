import {createContext, useState, useEffect} from "react";
import {jwtDecode} from "jwt-decode";

const AuthContext = createContext();

const AuthProvider = ({children}) => {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(null);

    useEffect(() => {
        const savedToken = localStorage.getItem("token");

        if (savedToken) {
        try {
            const decoded = jwtDecode(savedToken);
            setToken(savedToken);
            setUser(decoded);
        } catch (error) {
            console.error("Token inválido");
            localStorage.removeItem("token");
        }
        }
    }, []);

    const login = (token) => {
        try {
            const decoded = jwtDecode(token);
            setToken(token);
            setUser(decoded);

            localStorage.setItem("token", token);
        } catch (error) {
            console.error("Error al decodificar token");
        }
    };

    const logout = () => {
        setUser(null);
        setToken(null);
        localStorage.removeItem("token");
    };

    return (
        <AuthContext.Provider value={{user, token, rol: user?.rol, isAuthenticated: !!token, login, logout}}>
            {children}
        </AuthContext.Provider>
    )
}

export {AuthContext, AuthProvider}
