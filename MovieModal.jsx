import React from "react";
import "./MovieModal.css";

function MovieModal({ movie, setSelectedMovie }) {

  return (
    <div className="modal-overlay">

      <div className="modal">

        <button
          className="close-btn"
          onClick={() => setSelectedMovie(null)}
        >
          ✖
        </button>

        <img
          src={movie.Poster}
          alt={movie.Title}
          className="modal-image"
        />

        <h2>{movie.Title}</h2>

        <p>
          <strong>Year:</strong> {movie.Year}
        </p>

        <p>
          <strong>Type:</strong> {movie.Type}
        </p>

      </div>

    </div>
  );
}

export default MovieModal;