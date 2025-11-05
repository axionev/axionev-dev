import React from "react";

const CardFooter = ({ likes, onLike }) => {
    return(
    <div className="footer" style={{display: 'flex', justifyContent: 'space-around', alignItems: 'center'}}>
        <button onClick={onLike}>Like</button>
        <span>{likes} Likes </span>
    </div>
    )
}

export default CardFooter;