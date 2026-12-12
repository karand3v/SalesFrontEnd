import { React, useState, useEffect } from 'react'
import "./Signup.css";
import { Link, useNavigate } from "react-router-dom"
import facebook from "../assets/Sales/facebook.png";
import github from "../assets/Sales/github.png";
import google from "../assets/Sales/google.png";
import { Flip, toast } from 'react-toastify';
import { FaEye } from "react-icons/fa";
const Signup = () => {

    const [UserName, setUserName] = useState("");
    const [UsersEmail, setUserEmail] = useState("");
    const [UserPassword, setUserPassword] = useState("");
    const [isPasswordVisible, setPasswordVisible] = useState(false);
    const [formData, setFormData] = useState({
        UserName: "",
        UserHashedPassword: "",
        UserEmail: ""
    });
    const [InvalidEmail, setInvalidEmail] = useState(false);
    const [InvalidPassword, setInvalidPassword] = useState(false);

    const navigate = useNavigate();

    function handlechange(e) {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
        if (name === "UserEmail") {
            if( !isValidEmail(formData.UserEmail) ){
                setInvalidEmail(true);
                return;
            }else{
                setInvalidEmail(false);
            }
        } else if(name === "UserHashedPassword"){
            if( !isValidPassword(formData.UserHashedPassword)){
                setInvalidPassword(true)
            }else{
                setInvalidPassword(false);
            }
        };

    };

    const isValidEmail = (email) => /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email);
    const isValidPassword = (password) =>
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(password);

    async function signupSubmitHandler(e) {
        e.preventDefault();

        // console.log(formData.UserName);
        // console.log(formData.UserHashedPassword);
        // console.log(formData.UserEmail);
        if (formData.UserName === "" || formData.UserEmail === "" || formData.UserHashedPassword === "") {
            // alert("All fields are required");<div className=""></div>
            toast.info("All fields are required", {
                position: "top-right",
                autoClose: 1000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                theme: "dark",
                transition: Flip,
            });
            return;
        }

        if (!isValidEmail(formData.UserEmail)) {
            // alert("Invalid Email Format");
            toast.info("Invalid Email Format", {
                position: "top-right",
                autoClose: 1000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                theme: "dark",
                transition: Flip,
            });
            return;
        }

        if (!isValidPassword(formData.UserHashedPassword)) {
            // alert("Choose a stronger password , it should have eight characters including one uppercase letter, one lowercase letter, and one number or special character.");
            toast.info("Choose a stronger password , it should have eight characters including one uppercase letter, one lowercase letter, and one number or special character.", {
                position: "top-right",
                autoClose: 7000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                theme: "dark",
                transition: Flip,
            });
            return;
        }


        try {
            console.log(formData);
            const response = await fetch("https://localhost:44336/api/SalesReportManagement/signup", {
                method: "POST",
                headers: {
                    "Content-type": "application/json"
                },
                body: JSON.stringify(formData)
            });
            const data = await response.text();
            console.log(data);
            // toast.info('🦄 Wow so easy!');


            if (response.ok) {
                toast.success("User created successfully", {
                    position: "top-right",
                    autoClose: 2000,
                    hideProgressBar: false,
                    closeOnClick: false,
                    pauseOnHover: true,
                    draggable: true,
                    theme: "dark",
                    transition: Flip,
                })
                navigate("/login", { replace: true })
            }
            else {
                toast.info("User Already Exist", {
                    position: "top-right",
                    autoClose: 2000,
                    hideProgressBar: false,
                    closeOnClick: false,
                    pauseOnHover: true,
                    draggable: true,
                    theme: "dark",
                    transition: Flip,
                })
            }
            console.log(response.status);
            // 409 already exist 
            // 201 created successfully 
        } catch (e) {

            // console.log("SignUp Form Failed : " + e.message);
        }
    }
    function handleShowPassword(e) {
        console.log("show Password");
    }
    return (
        <div className="main-container">
            <div className="background-blur-circle"></div>
            <div className="background-blur-circle-second"></div>
            <div className="signup-container">
                <h1 className='signup-container-heading'>Sign up</h1>
                <form action="" onSubmit={signupSubmitHandler} className="signup-form" noValidate>
                    <label htmlFor="signup-username"> Username </label>
                    <input
                        type="text"
                        placeholder='UserName'
                        value={formData.UserName}
                        name="UserName"
                        onChange={handlechange}
                        id='signup-username'
                        noValidate
                    />
                    <label htmlFor="signup-email"> Email </label>
                    <input
                        type="text"
                        placeholder='user@email.com'
                        value={formData.UserEmail}
                        name="UserEmail"
                        onChange={handlechange}
                        id='signup-email'
                        noValidate
                    />

                    {InvalidEmail ? <p className='invalid inv-pass'> Invalid Email </p> : <></>}

                    <div className='password-div'>
                        <label htmlFor="signup-password"> Password </label>

                        <div className='password-inner-div'>

                            <input
                                type="password"
                                name="UserHashedPassword"
                                placeholder='Password'
                                value={formData.UserHashedPassword}
                                onChange={handlechange}
                                id='signup-password'
                                noValidate
                            />

                            <div className='show-pass-div'><FaEye /></div>
                        </div>
                    </div>
                    {InvalidPassword ? <p className='invalid inv-pass'> Invalid Password </p> : <></>}
                    <button type="submit">Sign Up</button>


                </form>
                <div className='difference-signup-division'>
                    <div className="difference-line"></div>
                    <p>OR</p>
                    <div className="difference-line"></div>
                </div>

                <div className='alternate-sign-up-div'>
                    {/* {
                        Array.from({length : 3} , ( _,i)=> i).map
                    } */}
                    <img src={facebook} alt="facebook" />
                    <img src={github} alt="github" />
                    <img src={google} alt="google" />
                </div>
                <p> Already Have An Account? <Link className='Login-link' to="/login"> Click Here </Link></p>
            </div>
        </div>
    )
}

export default Signup