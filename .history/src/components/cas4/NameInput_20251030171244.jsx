import React, { useState } from "react";

const NameInput = () => {
    const [name, setName] = useState("");
    console.log(name)

    return (
        <div>
            <input //ova ispitaj go
                type="text"
                placeholder="Enter your name"
                value={name}
            />
        </div>
    )
}

export default NameInput;