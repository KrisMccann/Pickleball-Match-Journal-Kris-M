import { useState } from "react";


function MatchForm({addMatch}) {
    const [opponentName, setOpponentName] = useState("");
    const [yourScore, setYourScore] = useState("");
    const [opponentScore, setOpponentScore] = useState("");
    const [matchResult, setMatchResult] = useState("");
    const [error, setError] = useState("");


    function handleSubmit(e){
        e.preventDefault();
        if (

            opponentName.trim() === "" ||
            yourScore === "" ||
            opponentScore === "" ||
            matchResult === ""
        ) {
            setError("Please complete all fields.");
            return;
        }

            if (Number(yourScore) < 0 || Number(opponentScore) < 0) {
            setError("Scores cannot be negative.");
            return;
        }

            setError("");
            const newMatch = {
            id: crypto.randomUUID(),
            opponentName: opponentName,
            yourScore: yourScore,
            opponentScore: opponentScore,
            matchResult: matchResult,
        
            };

            addMatch(newMatch);
            setOpponentName("");
            setYourScore("");
            setOpponentScore("");
            setMatchResult("");
            
        }

    
    
    return(
        <>

            <h2>Add a Match</h2>

            {error && <p>{error}</p>}

            <form onSubmit={handleSubmit}>

                <label>
                    Opponents Name
                    <input 
                    type="text" 
                    value={opponentName}
                    onChange={(e) => setOpponentName(e.target.value)}
                    />
                </label>
                <label>
                    Your Score
                    <input 
                    type="number"
                    value={yourScore}
                    onChange={(e) => setYourScore(e.target.value)}
                    />
                </label>
                <label>
                    Opponents Score
                    <input 
                    type="number" 
                    value={opponentScore}
                    onChange={(e) => setOpponentScore(e.target.value)}
                    />
                </label>
                <label>
                    Match Result
                    <select
                        value={matchResult}
                        onChange={(e) => setMatchResult(e.target.value)}
                        >
                        <option value="">Select Result</option>
                        <option>Win</option>
                        <option>Loss</option>
                    </select>
                </label>
                <button type="submit">Add a Match</button>
                


            </form>

        </>
    )

}

export default MatchForm