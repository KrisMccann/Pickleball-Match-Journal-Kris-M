function MatchForm() {
    return(
        <>

            <h2>Add a Match</h2>

            <form> 
                <label>
                    Opponents Name
                    <input type="text" />
                </label>
                <label>
                    Your Score
                    <input type="number" />
                </label>
                <label>
                    Opponents Score
                    <input type="number" />
                </label>
                <label>
                    Match Result
                    <select>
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