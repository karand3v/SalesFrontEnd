import { useState } from "react";
import "./LoginPage.css";
// import InputText from "./Form/InputText.jsx";
const LoginPage = ({ isLoggedIn, setIsLoggedIn }) => {
    const [loginFormData, setLoginFormData] = useState({
        userId: "",
        password: ""
    });


    async function LoginSubmitHandlet(e) {
        e.preventDefault();
        const formData = new FormData(e.target);
        const userId = Number(formData.get("userId"));
        const password = formData.get("password");
        const LoginData = {
            userId: userId,
            userPassword: password
        }
        try {
            const response = await fetch("https://localhost:44336/api/SalesReportManagement/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(LoginData)
            });
            if (response.ok) {
                console.log("Login successful");
                setIsLoggedIn(true);
            }
        }
        catch (error) {
            console.log("Error occurred while logging in:", error);
        }


    }
    return (
        <div className="login-container">
            <div className="login-form">
                <div>
                    <h2> Login / Sign Up </h2>
                </div>
                <div>
                    <form onSubmit={LoginSubmitHandlet}>
                        <input name="userId" placeholder="User ID" type="number" value={loginFormData.userId} onChange={(e) => setLoginFormData({ ...loginFormData, userId: e.target.value })} />
                        <input name="password" placeholder="Password" type="password" value={loginFormData.password} onChange={(e) => setLoginFormData({ ...loginFormData, password: e.target.value })} />
                        <button type="submit" className="login-button"> Login </button>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default LoginPage