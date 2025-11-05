import React, {useState} from "react";
import CardHeader from "./CardHeader";
import CardMain from "./CardMain";
import CardFooter from "./CardFooter";


const Card = ({ text }) => {
    const[likes, setLikes] = useState(0)
    const handleLike = () =>{
        setLikes(likes + 1)
    }
    return(
        <div className="card" style={{width:'300px', height: '600px', backgroundColor: 'purple', display: 'flex', flexDirection: 'column', justifyContent:'space-between' , padding: '16px' }}>
            <div className="card__header">
                <CardHeader title={"My card"} subtitle={"This is my subtitle"} />
            </div>
            <div className="card_main">
                <CardMain content={text}/>

            </div>
            <div className="card__footer">
                <CardFooter likes={likes} onLike={handleLike}/>
            </div>
        </div>
    )
}

export default Card