import React from "react";

const Button = ({
    chlidren,
    onClick,
    type = "button"
    variant = "primary"
}) => {
    return (

        <button onClick={onClick} type={type} variant={variant} >
            {children}
        </button>
    )
}

export default Button;