import React, { useState } from "react";

const ToggleText = () => {
    const [isVisible, setIsVisible] = useState(true)
    return (
        <div>
            <button onClick={() => setIsVisible(!isVisible)}>
                {isVisible ? "Hide" : "Show"}

            </button>
            {isVisible
                &&
                <div>
                    <p>oifhewnofhwefgw</p>
                </div>
            }

        </div>
    )
}

export default ToggleText;