import MatchCard from "./MatchCard.jsx";

function MatchHistory({ matches, deleteMatch, editMatch }) {
    return (
        <section>
            <h2>Match History</h2>

            {matches.length === 0 ? (
                <p>No matches recorded yet.</p>
            ) : (
                matches.map((match) => (
                    <MatchCard
                        key={match.id}
                        match={match}
                        deleteMatch={deleteMatch}
                        editMatch={editMatch}
                    />
                ))
            )}
        </section>
    );
}

export default MatchHistory;