import MatchCard from "./MatchCard.jsx";

function MatchHistory({ matches }) {
    return (
        <section>
            <h2>Match History</h2>

            {matches.map((match) => (
                <MatchCard key={match.id} match={match} />
            ))}
        </section>
    );
}

export default MatchHistory;