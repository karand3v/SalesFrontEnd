import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom';

const Logout = () => {
    const navigate = useNavigate();
    useEffect(() => {
        const user = localStorage.getItem("isLoggedIn");
        const userLoginInfo = JSON.parse(user)
        userLoginInfo.isLoggedIn = false;
        localStorage.removeItem("isLoggedIn");
        localStorage.removeItem("listArray");
        localStorage.removeItem("savedProducts");
        
        localStorage.setItem("isLoggedIn" , JSON.stringify(userLoginInfo));
        navigate("/" , {
            replace : true
        });
        window.location.replace("/");
    }, []);

    return (
        <div>Logging You Out hehehehehehehehhehe........</div>
    )
}

export default Logout