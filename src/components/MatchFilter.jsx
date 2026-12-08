function MatchFilter({ filter, setFilter }) {
    return (
        <div>
            <label>
                Filter Matches:
                <select
                    value={filter}
                    onChange={(e) => setFilter(e.target.value)}
                >
                    <option value="All">All Matches</option>
                    <option value="Win">Wins</option>
                    <option value="Loss">Losses</option>
                </select>
            </label>
        </div>
    );
}

export default MatchFilter;