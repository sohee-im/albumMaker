import { createContext, useContext, useState } from "react";
// Contexts are supposed to literally carry context to different 
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null); // null = not logged in

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (token) {
        // You can store more user info if needed
        setUser({ token });
        }
    }, []);

    const login = (userData) => {
        localStorage.setItem("token", userData.token)
        setUser(userData);
    }
    const logout = () => {
        localStorage.removeItem("token");
        setUser(null);
    }

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
        {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
  return useContext(AuthContext);
}