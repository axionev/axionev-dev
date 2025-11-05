import React from "react";

const FruitList = ({ listofFruits }) => {
    return (
        <div>
            <h2>List of fruits</h2>
            <ul>
                {listofFruits.map((fruit) => {
                    return (
                        <li>{fruit}</li>
                    )
                })}
            </ul>
        </div>
    )
}
export default FruitList