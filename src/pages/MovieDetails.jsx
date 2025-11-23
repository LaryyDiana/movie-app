import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getMovieDetailsEndpoint } from "../api/tmdbEndpoints";
import "../styles/details.css";

export default function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchMovie() {
      const url = getMovieDetailsEndpoint(id);
      const res = await fetch(url);
      const data = await res.json();
      setMovie(data);
      setLoading(false);
    }

    fetchMovie();
  }, [id]);

  if (loading) return <p>Loading...</p>;
  if (!movie) return <p>Not found</p>;

  return (
    <div className="details-container">
      <div className="details-poster">
        <img
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
        />
      </div>

      <div className="details-info">
        <h1>{movie.title}</h1>
        <p>
          <strong>Release date:</strong> {movie.release_date}
        </p>
        <p>
          <strong>Rating:</strong> ⭐ {movie.vote_average} ({movie.vote_count}{" "}
          votes)
        </p>
        <p>
          <strong>Genres:</strong> {movie.genres.map((g) => g.name).join(", ")}
        </p>

        <p className="overview">{movie.overview}</p>

        <button className="fav-btn">❤️ Add to Favorites</button>
      </div>
    </div>
  );
}
