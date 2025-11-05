import React, {useState} from "react";

const ToogleText = () => {
    const[isVisible, setIsVisible] = useState(true)
    return (
        <div>
            <button>
                {isVisible ? "Hide" : "Show"}
            </button>
            {isVisible ? "This is Visible" : ""}
        </div>
    )
}

export default ToggleText;