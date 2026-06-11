import { createContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const AuthContext = createContext();

export function AuthProvider ({children}) {
    const navigate = useNavigate();
    const [isLoggedIn, setIsLoggedIn] = useState(
        localStorage.getItem("isLoggedIn") === "true"
    )

    const Logout = () => {
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('role');
        setIsLoggedIn(false);
        navigate('/login')
    }

    const Login = (role) => {
        localStorage.setItem("isLoggedIn", "true")
        localStorage.setItem("role", role)
        setIsLoggedIn(true)
    }

    return (
        <AuthContext.Provider value= {{isLoggedIn, Login, Logout}}>
            {children}
        </AuthContext.Provider>
    )
}
