import React, { useState, useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Login from './components/Login';
import ActivityStats from "./components/activity-components/ActivityStats";
import LoginData from "./components/activity-components/LoginData";
import OwnerForm from "./components/owner-components/OwnerForm";
import OwnerTable from './components/owner-components/OwnerTable';
import OwnerDetails from './components/owner-components/OwnerDetails';
import PropertyForm from "./components/property-components/PropertyForm";
import PropertyTable from "./components/property-components/PropertyTable";
import PropertyDetails from "./components/property-components/PropertyDetails";
import ExpenseForm from "./components/expense-components/ExpenseForm";
import ExpenseTable from "./components/expense-components/ExpenseTable";
import VendorForm from "./components/expense-components/VendorForm";
import RoomTable from './components/supply-room-components/RoomTable';
import RoomForm from './components/supply-room-components/RoomForm';
import RoomDetails from './components/supply-room-components/RoomDetails';
// import PropertyForm from './components/supply-property-components/PropertyForm';
// import PropertyDetails from './components/supply-property-components/PropertyDetails';
// import PropertyTable from './components/supply-property-components/PropertyTable';
import { useAuth } from "./components/AuthContext";

function Routing() {
    const isMdOrLarger = () => window.innerWidth >= 768;

    const [loggedUserEmail, setLoggedUserEmail] = useState('');

    const [isExpanded, setIsExpanded] = useState(() => {
        if (typeof window !== "undefined" && isMdOrLarger()) {
            return JSON.parse(sessionStorage.getItem("isExpanded")) ?? false;
        }
        return false;
    });

    useEffect(() => {
        if (typeof window !== "undefined" && isMdOrLarger()) {
            sessionStorage.setItem("isExpanded", JSON.stringify(isExpanded));
        }
    }, [isExpanded]);

    const ProtectedRoute = ({ children }) => {
        const { user } = useAuth();
        setLoggedUserEmail(JSON.parse(localStorage.getItem("useremail")));
        return user ? children : <Navigate to="/supply/supply-login" />;
    };

    return (
        <div className="bg-[#000000] min-h-screen">
            <Routes>
                <Route path="/supply/supply-login" element={<Login />} />

                <Route
                    path="/supply/supply-user-activity-data"
                    element={
                        <ProtectedRoute>
                            <ActivityStats isExpanded={isExpanded} setIsExpanded={setIsExpanded} />
                        </ProtectedRoute>
                    } />
                <Route
                    path="/supply/supply-login-data/:id"
                    element={
                        <ProtectedRoute>
                            <LoginData isExpanded={isExpanded} setIsExpanded={setIsExpanded} />
                        </ProtectedRoute>
                    } />

                <Route
                    path="/supply/supply-owner-form"
                    element={
                        <ProtectedRoute>
                            <OwnerForm isExpanded={isExpanded} setIsExpanded={setIsExpanded} />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/supply/supply-owner-table"
                    element={
                        <ProtectedRoute>
                            <OwnerTable isExpanded={isExpanded} setIsExpanded={setIsExpanded} />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/supply/supply-owner-details/:id"
                    element={
                        <ProtectedRoute>
                            <OwnerDetails isExpanded={isExpanded} setIsExpanded={setIsExpanded} />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/supply/supply-property-form/:id"
                    element={
                        <ProtectedRoute>
                            <PropertyForm isExpanded={isExpanded} setIsExpanded={setIsExpanded} />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/supply/supply-property-table"
                    element={
                        <ProtectedRoute>
                            <PropertyTable isExpanded={isExpanded} setIsExpanded={setIsExpanded} />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/supply/supply-property-table/:id"
                    element={
                        <ProtectedRoute>
                            <PropertyTable isExpanded={isExpanded} setIsExpanded={setIsExpanded} />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/supply/supply-property-details/:id"
                    element={
                        <ProtectedRoute>
                            <PropertyDetails isExpanded={isExpanded} setIsExpanded={setIsExpanded} />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/supply/supply-room-form/:id"
                    element={
                        <ProtectedRoute>
                            <RoomForm isExpanded={isExpanded} setIsExpanded={setIsExpanded} />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/supply/supply-room-table"
                    element={
                        <ProtectedRoute>
                            <RoomTable isExpanded={isExpanded} setIsExpanded={setIsExpanded} />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/supply/supply-room-table/:id"
                    element={
                        <ProtectedRoute>
                            <RoomTable isExpanded={isExpanded} setIsExpanded={setIsExpanded} />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/supply/supply-room-details/:id"
                    element={
                        <ProtectedRoute>
                            <RoomDetails isExpanded={isExpanded} setIsExpanded={setIsExpanded} />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/supply/supply-expense-form"
                    element={
                        <ProtectedRoute>
                            <ExpenseForm isExpanded={isExpanded} setIsExpanded={setIsExpanded} loggedUserEmail={loggedUserEmail} />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/supply/supply-expense-table"
                    element={
                        <ProtectedRoute>
                            <ExpenseTable isExpanded={isExpanded} setIsExpanded={setIsExpanded} loggedUserEmail={loggedUserEmail} />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/supply/supply-vendor-form"
                    element={
                        <ProtectedRoute>
                            <VendorForm isExpanded={isExpanded} setIsExpanded={setIsExpanded} />
                        </ProtectedRoute>
                    }
                />

                {/* <Route
                    path="/supply/supply-property-form"
                    element={
                        <ProtectedRoute>
                            <PropertyForm isExpanded={isExpanded} setIsExpanded={setIsExpanded} />
                        </ProtectedRoute>
                    }
                /> */}
                {/* <Route
                    path="/supply/supply-property-table"
                    element={
                        <ProtectedRoute>
                            <PropertyTable isExpanded={isExpanded} setIsExpanded={setIsExpanded} />
                        </ProtectedRoute>
                    }
                /> */}
                {/* <Route
                    path="/supply/supply-property-details"
                    element={
                        <ProtectedRoute>
                            <PropertyDetails isExpanded={isExpanded} setIsExpanded={setIsExpanded} />
                        </ProtectedRoute>
                    }
                /> */}
            </Routes>
        </div>
    );
}

export default Routing;
