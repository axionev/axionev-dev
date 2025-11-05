import React, { useState } from "react";

const NameInput = () => {
    const [name, setName] = useState("");
    console.log(name)

    return (
        <div>
            <input //ova ispitaj go razgledaj i za Event
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e)=> setName(e.target.value)}
            />
            <h2> Hello, {name} </h2>
        </div>
    )
}

export default NameInput;