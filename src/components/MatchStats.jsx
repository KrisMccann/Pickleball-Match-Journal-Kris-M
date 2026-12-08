import StatCard from "./StatCard.jsx";

function MatchStats({ matches }) {

    // Calculate overall statistics from recorded matches
    
    const totalMatches = matches.length;

    const totalWins = matches.filter(
        (match) => match.matchResult === "Win"
    ).length;

    const totalLosses = matches.filter(
        (match) => match.matchResult === "Loss"
    ).length;

    return (
        <section>
            <h2>Match Statistics</h2>

            <StatCard title="Total Matches" value={totalMatches} />
            <StatCard title="Total Wins" value={totalWins} />
            <StatCard title="Total Losses" value={totalLosses} />
        </section>
    );
}

export default MatchStats;