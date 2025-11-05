import React from "react";

const TeamRoster = ({ listOfPlayers }) => {
    return (
        <div>
            <h2>Team Roster</h2>
            {listOfPlayers.map((player, idx) => (
                <div key={idx}>
                    <p>
                        {player.name} - {player.position} - {player.stats.isCaption ? "(Captain)" : ""}

                    </p>
                    <p>Goals:{player.stats.goals}, Asists:
                        {player.stats.assists}

                    </p>
                </div>
            ))}
        </div>
    )
}

export default TeamRoster