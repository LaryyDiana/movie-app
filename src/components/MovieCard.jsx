import { useState, useEffect } from "react";
import "./MovieCard.css";
import { Link } from "react-router-dom";
import { addFavorite, removeFavorite, isFavorite } from "../utils/favorites";

export default function MovieCard({ movie }) {
  const [favorite, setFavorite] = useState(false);

  useEffect(() => {
    setFavorite(isFavorite(movie));
  }, [movie]);

  function toggleFavorite() {
    if (favorite) {
      removeFavorite(movie);
    } else {
      addFavorite(movie);
    }
    setFavorite(!favorite);
  }

  return (
    <div className="movie-card">
      <Link
        to={`/${movie.type}/${movie.id}`}
        style={{ textDecoration: "none", color: "inherit" }}
      >
        <img src={movie.poster} alt={movie.title} className="movie-poster" />
        <h3 className="movie-title">{movie.title}</h3>
      </Link>

      <div className="card-details">
        <p>
          <strong>⭐</strong> {movie.vote_average}
        </p>
        <p>
          <strong>📅</strong> {movie.release_date}
        </p>
        <p className="overview">{movie.overview?.slice(0, 80)}...</p>
      </div>

      <button
        className={`favorite-btn ${favorite ? "active" : ""}`}
        onClick={toggleFavorite}
      >
        {favorite ? "❤️" : "🤍"}
      </button>
    </div>
  );
}
