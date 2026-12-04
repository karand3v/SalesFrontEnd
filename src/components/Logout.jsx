import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom';

const Logout = () => {
    const navigate = useNavigate();
    useEffect(() => {
        localStorage.setItem("isLoggedIn", 'no');
        navigate("/" , {
            replace : true
        });
        location.reload();
    }, []);
    return (
        <div>Logging You Out hehehehehehehehhehe........</div>
    )
}

export default Logout