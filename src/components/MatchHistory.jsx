import MatchCard from "./MatchCard.jsx";
import "./MatchHistory.css";

function MatchHistory({ matches, deleteMatch, editMatch }) {
    return (
        <section className="match-history">
            <h2>Match History</h2>

            {matches.length === 0 ? (
                <p>No matches found.</p>
            ) : (
                <ul>
                    {matches.map((match) => (
                        <li key={match.id}>
                            <MatchCard
                                match={match}
                                deleteMatch={deleteMatch}
                                editMatch={editMatch}
                            />
                        </li>
                    ))}
                </ul>
            )}
        </section>
    );
}

export default MatchHistory;