import React, {useState} from "react";

const NameInput = () => {
    const [name, setName] = useState ("");
    console.log(name)

    return (
        <div>
            <input
type="text"
            />
        </div>
    )
}

export default NameInput;