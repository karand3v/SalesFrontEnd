import { React, useState, useEffect } from 'react'

const Signup = () => {

    const [UserName, setUserName] = useState("");
    const [UsersEmail, setUserEmail] = useState("");
    const [UserPassword, setUserPassword] = useState("");
    const [formData, setFormData] = useState({
        UserName: "",
        UserHashedPassword: "",
        UserEmail: ""
    });


    function handlechange(e) {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    }


    async function signupSubmitHandler(e) {
        e.preventDefault();


        try {
            console.log(formData);
            const response = await fetch("https://localhost:44336/signup", {
                method: "POST",
                headers: {
                    "Content-type": "application/json"
                },
                body: JSON.stringify(formData)
            });
            const data = await response.text();
            console.log(data);
        } catch (e) {
            console.log("SignUp Form Failed : " + e.message);
        }
    }
    return (
        <div>
            <h1>Signup Page</h1>
            <form action="" onSubmit={signupSubmitHandler}>
                <input
                    type="text"
                    placeholder='UserName'
                    value={formData.UserName}
                    name="UserName"
                    onChange={handlechange}
                />
                <input
                    type="email"
                    placeholder='Email'
                    value={formData.UserEmail}
                    name="UserEmail"
                    onChange={handlechange}
                />
                <input
                    type="password"
                    name="UserHashedPassword"
                    placeholder='Password'
                    value={formData.UserHashedPassword}
                    onChange={handlechange}
                />
                <button type="submit">Sign Up</button>
            </form>
        </div>
    )
}

export default Signup