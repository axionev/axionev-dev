import React, {useState} from "react";
import CardHeader from "./CardHeader";
import CardMain from "./CardMain";


const Card = ({text}) => {
    return(
        <div className="card" style={{width:'300px', height: '600px', backgroundColor: 'blue'}}>
            <div className="card__header">
                <CardHeader title={"My card"} subtitle={"This is my subtitle"} />
            </div>
            <div className="card_main">
                <CardMain content={text}/>

            </div>
        </div>
    )
}

export default Card