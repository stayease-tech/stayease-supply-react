import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";
import Cookies from "js-cookie";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(() => {
        return JSON.parse(localStorage.getItem("user")) || null;
    });

    useEffect(() => {
        const checkAuthStatus = async () => {
            const getCSRFToken = () => Cookies.get("csrftoken");

            axios.defaults.withCredentials = true;
            axios.defaults.headers.common["X-CSRFToken"] = getCSRFToken();

            try {
                const response = await axios.post("/supply/auth-check/", {}, { withCredentials: true });
                if (response.data.isAuthenticated) {
                    localStorage.setItem("user", JSON.stringify(response.data.username));

                    setUser(response.data.username);
                } else {
                    setUser(null);

                    localStorage.removeItem("user");
                }
            } catch (error) {
                console.error("Auth check failed:", error);

                setUser(null);

                localStorage.removeItem("user");
            }
        };

        checkAuthStatus();
    }, []);

    const login = async (username, password) => {
        const getCSRFToken = () => Cookies.get("csrftoken");

        axios.defaults.withCredentials = true;
        axios.defaults.headers.common["X-CSRFToken"] = getCSRFToken();

        try {
            const response = await axios.post("/supply/login-data/", { username, password });

            if (response.data.success) {
                const permissions = response.data.permissions;

                const supplyPermissions = ['stayease_supply.delete_bed_data', 'stayease_supply.view_bed_data', 'stayease_supply.view_neighbourhood_image', 'stayease_supply.add_price_board_detail', 'stayease_supply.delete_property_data', 'stayease_supply.add_bed_data', 'stayease_supply.view_property_detail', 'stayease_supply.delete_neighbourhood_image', 'stayease_supply.change_neighbourhood_image', 'stayease_supply.delete_room_data', 'stayease_supply.change_room_data', 'stayease_supply.delete_owner_data', 'stayease_supply.change_property_data', 'stayease_supply.delete_price_board_detail', 'stayease_supply.add_room_data', 'stayease_supply.view_price_board_detail', 'stayease_supply.change_owner_data', 'stayease_supply.view_property_data', 'stayease_supply.change_property_detail', 'stayease_supply.view_room_data', 'stayease_supply.view_owner_data', 'stayease_supply.add_neighbourhood_image', 'stayease_supply.delete_property_detail', 'stayease_supply.add_property_detail', 'stayease_supply.add_owner_data', 'stayease_supply.change_bed_data', 'stayease_supply.change_price_board_detail', 'stayease_supply.add_property_data'];

                const containsAll = (arr1, arr2) => arr1.every(item => arr2.includes(item));

                if (containsAll(supplyPermissions, permissions)) {
                    setUser(response.data.username);
                    localStorage.setItem("useremail", JSON.stringify(response.data.useremail));
                    localStorage.setItem("login_id", response.data.login_id);

                    return true;
                } else {
                    return false;
                }
            }
        } catch (error) {
            console.error("Login failed:", error);
            return false;
        }
    };

    const logout = async () => {
        const getCSRFToken = () => Cookies.get("csrftoken");
        axios.defaults.withCredentials = true;
        axios.defaults.headers.common["X-CSRFToken"] = getCSRFToken();
        try {
            await axios.post("/supply/logout/", { loginId: localStorage.getItem("login_id") });

            setUser(null);
            localStorage.removeItem('useremail');
            localStorage.removeItem('login_id');
        } catch (error) {
            console.error("Logout failed:", error);
        }
    };

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
