
import { createContext, useContext, useState } from "react";
import api from "../services/api";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem("todoUser")) || null;
        } catch {
            return null;
        }
    });

    const login = async (email, password) => {
        const response = await api.post("/auth/login", {
            email,
            password
        });

        setUser(response.data.user);
        localStorage.setItem("todoUser", JSON.stringify(response.data.user));

        return response.data;
    };

    const signup = async (name, email, password) => {
        const response = await api.post("/auth/signup", {
            name,
            email,
            password
        });

        setUser(response.data.user);
        localStorage.setItem("todoUser", JSON.stringify(response.data.user));

        return response.data;
    };

    const logout = async () => {
        await api.post("/auth/logout");

        setUser(null);
        localStorage.removeItem("todoUser");
    };

    return (
        <AuthContext.Provider value={{ user, login, signup, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
