import React, { useState } from "react";

const NameInput = () => {
    const [name, setName] = useState("");
    console.log(name)

    const [age, setAge] = useState("18")





    return (
        <div>
            <input 
            type="text"
            placeholder="Enter Your Age"
            value={age} // mi pisuva tuka i bukvi da go napravam da mi bide samo brojki po default.
            onChange={(e)=> setAge (e.target.value)}
            
            />
            <h2>Your Age is: {age} </h2>
            <input //ova ispitaj go razgledaj i za Event
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />  
            <h2> Hello, {name} </h2>
        </div>
    )
}

export default NameInput;
