import React, { useState, useEffect } from "react";
import Button from "./Button";
import Input from "./input";

const Login = () => {
    const [userName, setUserName] = useState("")
    const [password, setPassword] = useState("")
    const [fieldType, setFieldType] = useState("password")


    const setToggle = () => {
        setFieldType(fieldType === "password" ? "text" : "password")
    }

    const handleSubmit = (event) => {
        event.preventDefault();
        alert(`Username: ${userName}, Passwrod:${password}`)
    }

    return (
        <div
            style={{
                maxWidth: "400px",
                margin: "50px auto",
                padding: "20px",
                border: "1px solid #ccc",
                borderRadius: "8px",
                textAlign: 'center',
            }}
        >
            <h2>Login Page</h2>
            <form onSubmit={handleSubmit}>
                <Input
                    type={'text'}
                    placeholder="Enter Your Username"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                />
                <Input
                    type={fieldType}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    setToggle={setToggle}
                    mouseDown={()=> setFieldType("text")}
                    mouseUp={()=> setFieldType("password")}
                />

                <Button type='submit'>Sign In</Button>
                <Button type='button' onClick={() => alert("Register clicked")} variant='secondary'>Register</Button>
            </form>
        </div>
    )
}
export default Login;