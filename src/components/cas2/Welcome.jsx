import React from "react";

const Welcome = (props) => {

    return (
        <div>
            <p>Hi and Welcome to my App your name is {props.name} {props.lastName}</p>
            <p>Your age is: {props.age}</p>
        </div>
    )
}

export default Welcome