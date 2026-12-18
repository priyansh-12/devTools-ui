import { createContext, useState } from "react";

export const AuthContext = createContext();

// The signed-in user is kept in sessionStorage so a page refresh doesn't sign you out.
// It is cleared when the browser tab is closed.
const STORAGE_KEY = "devdeck.user";

// Keep only what the UI needs. Never store the password the backend sends back.
const toSessionUser = (userData) => ({
    id: userData.id,
    username: userData.username,
    email: userData.email,
    fullName: userData.fullName,
});

const readStoredUser = () => {
    try {
        const raw = sessionStorage.getItem(STORAGE_KEY);
        return raw ? JSON.parse(raw) : null;
    } catch {
        return null;
    }
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(readStoredUser);

    const login = (userData) => {
        const sessionUser = toSessionUser(userData);
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(sessionUser));
        setUser(sessionUser);
    };

    const logout = () => {
        sessionStorage.removeItem(STORAGE_KEY);
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};
