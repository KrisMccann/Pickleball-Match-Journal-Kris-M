function MatchCard({ match, deleteMatch }) {
    return (
        <div>
            <h3>{match.opponentName}</h3>
            <p>Your Score: {match.yourScore}</p>
            <p>Opponent Score: {match.opponentScore}</p>
            <p>Result: {match.matchResult}</p>
            <button onClick={() => deleteMatch(match.id)}>
             Delete
            </button>
        </div>
    );
}

export default MatchCard;