import { useState } from "react";

function MatchCard({ match, deleteMatch, editMatch }) {

    // Control the visibility of the delete confirmation


    const [showConfirm, setShowConfirm] = useState(false);
    return (
        <div className="match-card">
            <h3>{match.opponentName}</h3>
            <p>Your Score: {match.yourScore}</p>
            <p>Opponent Score: {match.opponentScore}</p>
            <p>Result: {match.matchResult}</p>
            <button className="edit-button" onClick={() => editMatch(match)}>
                Edit
            </button>
            {showConfirm ? (
                <div>
                    <p>Are you sure you want to delete this match?</p>

                    <button className="delete-button" onClick={() => deleteMatch(match.id)}>
                        Yes
                    </button>

                    <button className="cancel-button" onClick={() => setShowConfirm(false)}>
                        Cancel
                    </button>

                </div>
            ) : (
                <button className="delete-button" onClick={() => setShowConfirm(true)}>
                    Delete
                </button>
            )}

        </div>
    );
}

export default MatchCard;