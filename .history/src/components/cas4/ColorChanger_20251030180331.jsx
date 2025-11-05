import React, {useState} from "react";

const ColorChanger = () => {
    const [color, setColor] = useState ("blue")


    return (
        <div style={{backgroundColor: color, width: "200px", padding: "20px"}}>
            <p>BackgroundColor : {color} </p>
            <button onClick={()=> setColor("Green")}>Green</button>
            <button>Red</button>
            <button>Yellow</button>

        </div>
    )
}

export default ColorChanger;