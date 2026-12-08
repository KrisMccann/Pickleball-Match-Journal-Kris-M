import MatchForm from "./components/MatchForm.jsx";
import { useState } from "react";
import mockMatches from "./data/mockMatches.js";
import MatchHistory from "./components/MatchHistory.jsx";
import MatchFilter from "./components/MatchFilter.jsx";
import MatchStats from "./components/MatchStats.jsx";

function App() {
    const [matches, setMatches] = useState(mockMatches);
    const [editingMatch, setEditingMatch] = useState(null);
    const [filter, setFilter] = useState("All");

    function addMatch(newMatch) {
        setMatches([...matches, newMatch]);
    }

    function deleteMatch(id) {
        setMatches(matches.filter((match) => match.id !== id));
    }

    function editMatch(match) {
        setEditingMatch(match);
    }

    function updateMatch(updatedMatch) {
        setMatches(matches.map((match) =>
            match.id === updatedMatch.id ? updatedMatch : match
        ));

        setEditingMatch(null);
    }

    function cancelEdit() {
        setEditingMatch(null);
    }

    const filteredMatches = matches.filter((match) => {
        if (filter === "All") {
            return true;
        }

        return match.matchResult === filter;
    });

    return (
        <>
            <h1>Pickleball Match Journal</h1>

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

export default App;