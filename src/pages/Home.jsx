import MatchForm from "../components/MatchForm.jsx";
import MatchStats from "../components/MatchStats.jsx";
import MatchFilter from "../components/MatchFilter.jsx";
import MatchHistory from "../components/MatchHistory.jsx";

function Home({
    matches,
    filteredMatches,
    editingMatch,
    addMatch,
    updateMatch,
    cancelEdit,
    deleteMatch,
    editMatch,
    filter,
    setFilter
}) {
    return (
        <>
            <section>
                <h2>Welcome to Pickleball Match Journal</h2>
                <p>
                    Record your pickleball matches, review your results,
                    and track your performance over time.
                </p>
            </section>

            <MatchForm
                key={editingMatch ? editingMatch.id : "new"}
                addMatch={addMatch}
                editingMatch={editingMatch}
                updateMatch={updateMatch}
                cancelEdit={cancelEdit}
            />

            <MatchStats matches={matches} />

            <MatchFilter
                filter={filter}
                setFilter={setFilter}
            />

            <MatchHistory
                matches={filteredMatches}
                deleteMatch={deleteMatch}
                editMatch={editMatch}
            />
        </>
    );
}

export default Home;