import React from "react";

const CardFooter = ({ likes, onLike }) => {
    return(
    <div className="footer">
        <button onClick={onLike}>Like</button>
        <span>{likes} Likes </span>
    </div>
    )
}

export default CardFooter;