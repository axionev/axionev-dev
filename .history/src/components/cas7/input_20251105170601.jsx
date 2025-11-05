import React, { useEffect, useState } from "react";
import Button from "./Button";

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
            <input 
            type={type}
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            onMouseDOwn={mouseDown}
            onMouseUp={maouseUp}
            style={{width: '100%', padding: '8px'}}
            />
            )}

{setToggle && (
   <Button onClick={setToggle}>Toggle Password</Button>
)}

{changeInput &&(
    <Button>Switch Input/TextArea</Button>
)}
        </div>
    )
}

export default Input;