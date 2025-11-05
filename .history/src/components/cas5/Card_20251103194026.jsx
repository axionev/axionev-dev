import React, {useState} from "react";
import CardHeader from "./CardHeader";


const Card = () => {
    return(
        <div className="card">
            <div className="card__header">
                <CardHeader title={"My card"} subtitle={"This is my subtitle"}/>
            </div>
            
        </div>
    )
}

export default Card