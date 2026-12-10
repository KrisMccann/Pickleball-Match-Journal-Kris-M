import MatchForm from "./components/MatchForm.jsx";
import { useState } from "react";
import mockMatches from "./data/mockMatches.js";
import MatchHistory from "./components/MatchHistory.jsx";
import MatchFilter from "./components/MatchFilter.jsx";
import MatchStats from "./components/MatchStats.jsx";
import "./App.css";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";


// Manage match data, editing, and filtering state

function App() {
  const [matches, setMatches] = useState(mockMatches);
  const [editingMatch, setEditingMatch] = useState(null);
  const [filter, setFilter] = useState("All");


  // Add a new match to the journal

  function addMatch(newMatch) {
    setMatches([...matches, newMatch]);
  }

  // Remove a match and reset editing state if needed

  function deleteMatch(id) {
    setMatches(matches.filter((match) => match.id !== id));

    if (editingMatch && editingMatch.id === id) {
      setEditingMatch(null);
    }
  }

  // Load the selected match into the form

  function editMatch(match) {
    setEditingMatch(match);
  }

  	// Update an existing match and exit editing mode

  function updateMatch(updatedMatch) {
    setMatches(matches.map((match) =>
      match.id === updatedMatch.id ? updatedMatch : match
    ));

    setEditingMatch(null);
  }

  // Cancel editing and reset the form

  function cancelEdit() {
    setEditingMatch(null);
  }

  // Filter match history based on the selected result

  const filteredMatches = matches.filter((match) => {
    if (filter === "All") {
      return true;
    }

    return match.matchResult === filter;
  });

  return (
    <main className="app-container">

      <Header />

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
      <Footer />
    </main>
  );
}

export default App;