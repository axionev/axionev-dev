import React from "react";

const TeamRoster = ({ listOfPlayers }) => {
    return (
        <div>
            <h2>Team Roster</h2>
            {listOfPlayers.map((player, idx) => (
                <div key={idx}>

                </div>
            ))}
        </div>
    )
}

export default TeamRoster