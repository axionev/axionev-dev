import React from "react";

const Button = ({
    chlidren,
    onClick,
    type = "button",
    variant = "primary",
    disabled = false
}) => {
    //CSS
    const baseStyle = {
        padding: "10px 20px",
        borderRadius: "6px",
        border: "none",
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.6 : 1,
        margin: '5px',
        transition: "backgroud-color 0.3s ease",
    }

    const variantStyles = {
        primary: { backgroundColor: "#007bff", color: "white" },
        secondary: { backgroundColor: "#6c757d", color: "white" },
        warning: { backgroundColor: "#dc3545", color: "white" },
        outline: { backgroundColor: "transparent", border: "1px solid #007bff", color: "#007bff" },
    };


const style = {...baseStyle, ...variantStyles[variant]}

    return (

        <button onClick={onClick} type={type} variant={variant} disabled={disabled} style={style}>
            {children}
        </button>
    )
}

export default Button;