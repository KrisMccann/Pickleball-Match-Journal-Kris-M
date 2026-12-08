import MatchForm from "./components/MatchForm.jsx";
import { useState } from "react";
import mockMatches from "./data/mockMatches.js";
import MatchHistory from "./components/MatchHistory.jsx";



function App() {
const [matches, setMatches] = useState(mockMatches);
const [editingMatch, setEditingMatch] = useState(null);

function addMatch(newMatch){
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
    <p>Total Matches:{matches.length}</p>
    <MatchHistory
    matches={matches}
    deleteMatch={deleteMatch}
    editMatch={editMatch}
/>


    </>
    
  )
}

export default App