import { useEffect, useState } from "react";
import "./LoginPage.css";
import { useNavigate , Link} from "react-router-dom";
import loginImage from "C:\\DEV\\Task2\\React\\taskTwo\\src\\assets\\Sales\\user.png";
import { BiColor } from "react-icons/bi";
import { toast, Zoom } from "react-toastify";
// import InputText from "./Form/InputText.jsx";

const LoginPage = ({ isLoggedIn, setIsLoggedIn }) => {
    const [loginFormData, setLoginFormData] = useState({
        userId: "",
        password: ""
    });

    const navigate = useNavigate();
    useEffect(() => {
        // console.log(isLoggedIn);
        if (isLoggedIn) {
            navigate("/", { replace: true });
            // window.location.replace("/login");
        }
    }, [isLoggedIn, navigate]);

    async function LoginSubmitHandler(e) {
        e.preventDefault();
        const formData = new FormData(e.target);
        const userId = (formData.get("userId"));
        const password = formData.get("password");

        if( userId == "" && password == "" ){
            toast.warning("Both Input Fields are required" , { theme : "dark"})
            return;
        }else if(userId !== "" && password === ""){
            toast.warning("Password Field is Required" ,  { theme : "dark"})
            return;
        }else if(userId == "" && password !== ""){
            toast.warning("Username required" , { theme : "dark"});
            return;
        }
        const LoginData = {
            UserName: userId,
            UserHashedPassword: password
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
                const data = await response.json();
                let user = {
                    isLoggedIn: true,
                    userinfo: data
                };
                localStorage.setItem("isLoggedIn", JSON.stringify(user));
                console.log(user);
                toast.success("Successfully Logged In" ,{
                    theme: "dark" ,
                    transition : Zoom
                });
                setIsLoggedIn(true);
            } else {
                toast.warning("Invalid Username Or Password" , {
                    theme : "dark"
                });
                // console.log("Wrong Password");
            }
        }
        catch (error) {
            console.log("Error while logging in:", error);
        }
    }
    return (
        <div className="login-container">
            <div className="background-blur-circle">
            </div>
            <div className="background-blur-circle-second">
            </div>
            <div className="login-form-cover">
                <div className="header-div">
                    <img src={loginImage} alt="" />
                    <h2 className="login-container-header"> Login / Sign Up </h2>
                </div>
                <div className="Loginform-container">
                    <form onSubmit={LoginSubmitHandler} className="login-form">
                        <input name="userId" placeholder="UserName" type="text" value={loginFormData.userId} onChange={(e) => setLoginFormData({ ...loginFormData, userId: e.target.value })} />
                        <input name="password" placeholder="Password" type="password" value={loginFormData.password} onChange={(e) => setLoginFormData({ ...loginFormData, password: e.target.value })} />
                        <div className="mid-form-div">
                            <div className="mid-form-div-sub-div">
                            <input type="checkbox" id="remember-me" name="remember-me" />
                            <label htmlFor="remember-me">Remember me</label>
                            </div>
                            <Link to="/about" className="forgot-password-link" > Forgot Password ?</Link>
                        </div>
                        <button type="submit" className="login-button"> Login </button>
                    </form>

                    <p> Dont have an account? <Link className="signup-Link" to='/signup'> Click Here </Link> </p>
                </div>
            </div>
        </div>
    )
}

export default LoginPage