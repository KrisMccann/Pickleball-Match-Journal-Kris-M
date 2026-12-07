import MatchForm from "./components/MatchForm.jsx";
import { useState } from "react";
import mockMatches from "./data/mockMatches.js";



function App() {
const [matches, setMatches] = useState(mockMatches);

function addMatch(newMatch){
  setMatches([...matches, newMatch]);

}


  return (
    <>
   
    <h1>Pickleball Match Journal</h1>
    <MatchForm addMatch={addMatch} />
    <p>Total Matches:{matches.length}</p>


    </>
    
  )
}

export default App