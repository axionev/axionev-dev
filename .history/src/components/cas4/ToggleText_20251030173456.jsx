import React, {useState} from "react";

const ToogleText = () => {
    const[isVisible, setIsVisible] = useState(true)
    return (
        <div>
            <button>
                onClick={()=>setIsVisible(!isVisible)}
                {isVisible ? "Hide" : "Show"}
            </button>
            {isVisible ? "This is Visible" : ""}
        </div>
    )
}

export default ToggleText;