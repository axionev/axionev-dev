import React, {useState} from "react";
import CardHeader from "./CardHeader";
import CardMain from "./CardMain";


const Card = () => {
    return(
        <div className="card" style={{width:'300px', height: '600px', backgroundColor: 'blue'}}>
            <div className="card__header">
                <CardHeader title={"My card"} subtitle={"This is my subtitle"} />
            </div>
            
        </div>
    )
}

export default Card