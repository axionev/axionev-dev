import React, {useState} from "react";

const ColorChanger = () => {
    const [color, setCplor] = useState ("blue")


    return (
        <div style={{backgroundColor: color, width: "200px", padding: "20px"}}>

        </div>
    )
}

export default ColorChanger;