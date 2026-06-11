import { useContext, useState } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from '../Context/AuthContext'
function Dashboard () {
    const { Logout } = useContext(AuthContext)
    const handleLogout = () => {
        Logout();
    }
    return (
        <div>
            <h2> Welcome </h2>
            <p> you are logged in </p>
            <button onClick={handleLogout}> Logout </button>
        </div>
    )
}

export default Dashboard;