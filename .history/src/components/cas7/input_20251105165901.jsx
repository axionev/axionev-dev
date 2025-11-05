import React, { useEffect, useState } from "react";

const Input = ({
    type,
    placeholder,
    value,
    onChange,
    setToggle,
    mouseDown,
    mouseUp,
    renderTextArea,
    changeInput,
}) => {

    return (
        <div>
            {renderTextArea ? (
                <textarea
                placeholder={placeholder}
            value={value}
            onChange={onChange}
            style={{ width: '100%', padding: '8px' }}
                />
            ) : (
            <input />
            )}
        </div>
    )
}

export default Input