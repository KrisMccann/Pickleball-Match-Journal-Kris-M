import { useState } from "react";
import "./MatchForm.css";


function MatchForm({ addMatch, editingMatch, updateMatch, cancelEdit }) {
    const [opponentName, setOpponentName] = useState(
        editingMatch ? editingMatch.opponentName : ""
    );

    const [yourScore, setYourScore] = useState(
        editingMatch ? editingMatch.yourScore : ""
    );

    const [opponentScore, setOpponentScore] = useState(
        editingMatch ? editingMatch.opponentScore : ""
    );

    const [matchResult, setMatchResult] = useState(
        editingMatch ? editingMatch.matchResult : ""
    );


    const [error, setError] = useState("");


    // Validate form inputs before saving a match


    function handleSubmit(e) {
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

        if (!Number.isInteger(Number(yourScore)) ||
            !Number.isInteger(Number(opponentScore))) {
            setError("Scores must be whole numbers.");
            return;
        }

        if (Number(yourScore) === Number(opponentScore)) {
            setError("A completed match cannot end in a tie.");
            return;
        }

        if (matchResult === "Win" &&
            Number(yourScore) < Number(opponentScore)) {
            setError("Your score must be higher for a win.");
            return;
        }

        if (matchResult === "Loss" &&
            Number(yourScore) > Number(opponentScore)) {
            setError("Your score must be lower for a loss.");
            return;
        }

        setError("");

        // Create a match object using the form values

        const newMatch = {

            // Update an existing match or add a new match

            id: editingMatch ? editingMatch.id : crypto.randomUUID(),
            opponentName: opponentName,
            yourScore: Number(yourScore),
            opponentScore: Number(opponentScore),
            matchResult: matchResult
        };


        if (editingMatch) {
            updateMatch(newMatch);
        } else {
            addMatch(newMatch);
        }


        setOpponentName("");
        setYourScore("");
        setOpponentScore("");
        setMatchResult("");

    }


    return (
        <section className="match-form">

            <h2>{editingMatch ? "Edit Match" : "Add a Match"}</h2>

            {error && <p className="form-error">{error}</p>}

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
                <button type="submit">
                    {editingMatch ? "Save Changes" : "Add a Match"}
                </button>

                {editingMatch && (
                    <button type="button" onClick={cancelEdit}>
                        Cancel
                    </button>
                )}



            </form>

        </section>
    )

}

export default MatchForm