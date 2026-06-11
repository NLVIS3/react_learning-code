import { useContext, useState } from "react";
import '../App.css'
import { AuthContext } from '../Context/AuthContext'
function Unauthorized () {

    const { Logout } = useContext(AuthContext)
    const handleLogoutUn = () => {
        Logout();
    }
    return (
        <div className="containterBox">
            <p> You are unauthorized to this page</p>
             <button onClick={handleLogoutUn}> Logout </button>
        </div>
    )
}

export default Unauthorized;