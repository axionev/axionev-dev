import React from "react"

const CardHeader = ({ title, subtitle }) => {
    return(
        <div className="header">
            <h2 className="header__title">{title}</h2>
            <h4 className="header__subtitle">{subtitle}</h4>
        </div>
    )
}

export default CardHeader