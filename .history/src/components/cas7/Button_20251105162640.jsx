import React from "react";

const Button = ({
    chlidren,
    onClick,
    type = "button",
    variant = "primary",
    disabled = false
}) => {
    return (

        <button onClick={onClick} type={type} variant={variant} disabled= {disabled}>
            {children}
        </button>
    )
}

export default Button;