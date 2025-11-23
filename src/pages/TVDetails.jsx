import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getSeriesDetailsEndpoint } from "../api/tmdbEndpoints";

export default function TVDetails() {
  const { id } = useParams();
  const [show, setShow] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchShow() {
      const url = getSeriesDetailsEndpoint(id);
      const res = await fetch(url);
      const data = await res.json();
      setShow(data);
      setLoading(false);
    }

    fetchShow();
  }, [id]);

  if (loading) return <p>Loading...</p>;
  if (!show) return <p>Not found</p>;

  return (
    <div className="details-container">
      <div className="details-poster">
        <img
          src={`https://image.tmdb.org/t/p/w500${show.poster_path}`}
          alt={show.name}
        />
      </div>

      <div className="details-info">
        <h1>{show.name}</h1>
        <p>
          <strong>First air date:</strong> {show.first_air_date}
        </p>
        <p>
          <strong>Rating:</strong> ⭐ {show.vote_average} ({show.vote_count}{" "}
          votes)
        </p>
        <p>
          <strong>Genres:</strong> {show.genres.map((g) => g.name).join(", ")}
        </p>

        <p className="overview">{show.overview}</p>

        <button className="fav-btn">❤️ Add to Favorites</button>
      </div>
    </div>
  );
}
