import React from "react";
import "./MovieCard.css";

function MovieCard({ movie, setSelectedMovie }) {

  return (
    <div
      className="movie-card"
      onClick={() => setSelectedMovie(movie)}
    >

      <img
        src={movie.Poster}
        alt={movie.Title}
        className="movie-image"
      />

      <div className="movie-content">

        <h2>{movie.Title}</h2>

        <div className="movie-info">

          <span>{movie.Type}</span>

          <span className="year-badge">
            {movie.Year}
          </span>

        </div>

      </div>

    </div>
  );
  }

export default MovieCard;