import { useState, useEffect } from "react";
import mockMatches from "./data/mockMatches.js";
import "./App.css";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import { Routes, Route } from "react-router-dom";
import About from "./pages/About.jsx";


// Manage match data, editing, and filtering state

function App() {
  // Load saved matches or use mock data
const [matches, setMatches] = useState(() => {
    try {
        const savedMatches = localStorage.getItem("pickleballMatches");

        if (savedMatches) {
            const parsedMatches = JSON.parse(savedMatches);

            if (Array.isArray(parsedMatches)) {
                return parsedMatches;
            }
        }
    } catch (error) {
        console.error("Unable to load saved matches:", error);
    }

    return mockMatches;
});
  const [editingMatch, setEditingMatch] = useState(null);
  const [filter, setFilter] = useState("All");

  // Save matches whenever the match history changes
// Save matches whenever the match history changes
useEffect(() => {
    try {
        localStorage.setItem("pickleballMatches", JSON.stringify(matches));
    } catch (error) {
        console.error("Unable to save matches:", error);
    }
}, [matches]);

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
    <div className="app-container">
      <Header />

      <main>
        <Routes>
          <Route
            path="/"
            element={
              <Home
                matches={matches}
                filteredMatches={filteredMatches}
                editingMatch={editingMatch}
                addMatch={addMatch}
                updateMatch={updateMatch}
                cancelEdit={cancelEdit}
                deleteMatch={deleteMatch}
                editMatch={editMatch}
                filter={filter}
                setFilter={setFilter}
              />
            }
          />

          <Route path="/about" element={<About />} />
          <Route path="*" element={<h2>Page Not Found</h2>} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;