import React, { useEffect, useState } from "react";
import "./App.css";

import MovieCard from "./components/MovieCard";
import SearchBar from "./components/SearchBar";
import MovieModal from "./components/MovieModal";

function App() {

  const API_KEY = process.env.REACT_APP_OMDB_API_KEY;

  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("Batman");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [selectedMovie, setSelectedMovie] = useState(null);

  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {

    fetchMovies();

  }, [search]);

  const fetchMovies = async () => {

    try {

      setLoading(true);

    const response = await fetch(
  `https://www.omdbapi.com/?s=${search}&apikey=${API_KEY}`
);
      const data = await response.json();

      if (data.Response === "True") {

        setMovies(data.Search);
        setError("");

      } else {

        setError(data.Error);
        setMovies([]);

      }

      setLoading(false);

    } catch (err) {

      setError("Something went wrong");
      setLoading(false);

    }
  };

  return (
    <div className={darkMode ? "app dark" : "app light"}>

      <div className="top-section">

        <h1>🎬 Movie Listing App</h1>

        <button
          className="theme-btn"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? "☀ Light Mode" : "🌙 Dark Mode"}
        </button>

      </div>

      <SearchBar
        search={search}
        setSearch={setSearch}
      />

      {loading && (
        <h2 className="status-text">
          Loading Movies...
        </h2>
      )}

      {error && (
        <h2 className="status-text">
          {error}
        </h2>
      )}

      <div className="movie-container">

        {movies.map((movie) => (

          <MovieCard
            key={movie.imdbID}
            movie={movie}
            setSelectedMovie={setSelectedMovie}
          />

        ))}

      </div>

      {selectedMovie && (

        <MovieModal
          movie={selectedMovie}
          setSelectedMovie={setSelectedMovie}
        />

      )}

    </div>
  );
}

export default App;