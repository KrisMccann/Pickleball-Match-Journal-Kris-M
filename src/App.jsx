import MatchForm from "./components/MatchForm.jsx";
import { useState } from "react";
import mockMatches from "./data/mockMatches.js";
import MatchHistory from "./components/MatchHistory.jsx";



function App() {
const [matches, setMatches] = useState(mockMatches);

function addMatch(newMatch){
  setMatches([...matches, newMatch]);

}
function deleteMatch(id) {
    setMatches(matches.filter((match) => match.id !== id));
}


  return (
    <>
   
    <h1>Pickleball Match Journal</h1>
    <MatchForm addMatch={addMatch} />
    <p>Total Matches:{matches.length}</p>
    <MatchHistory matches={matches} deleteMatch={deleteMatch} />


    </>
    
  )
}

export default App