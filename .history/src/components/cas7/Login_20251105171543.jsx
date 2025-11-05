import React, {useState, useEffect} from "react";
import Button from "./Button";
import Input from "./input";

const Login = () => {
    const {userName, setUsersName} = useState("")
    const{password, setPassword} = useState ("") 
    const {filedType, setFieldType} = useState ("password")


    const setToggle = () => {
        setFieldType(filedType === "password" ? "text" : "password")
    }

    return(
        <div
        style={{
            maxWidth: "400px",
            margin: "50px auto",
            padding: "20px"
            border: "1px solid #ccc",
            borderRadius: "8px",
            textAlign: 'center'
        }}
        >
            
        </div>
    )
}
export default Login;