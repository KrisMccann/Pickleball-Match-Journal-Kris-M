function MatchCard({ match }) {
    return (
        <div>
            <h3>{match.opponentName}</h3>
            <p>Your Score: {match.yourScore}</p>
            <p>Opponent Score: {match.opponentScore}</p>
            <p>Result: {match.matchResult}</p>
        </div>
    );
}

export default MatchCard;