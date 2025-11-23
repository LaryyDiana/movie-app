import { useEffect, useState } from "react";
import { getSeriesEndpoint } from "../api/tmdbEndpoints";
import { adaptTMDBList } from "../api/tmdbAdaptors";
import MovieCard from "./MovieCard";

export function PopularTVShows() {
  const [shows, setShows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchShows() {
      try {
        setLoading(true);
        setError(null);

        const url = getSeriesEndpoint("popular");
        const response = await fetch(url);

        if (!response.ok) {
          throw new Error("Eroare la încărcarea serialelor");
        }

        const data = await response.json();
        const adapted = adaptTMDBList(data);

        setShows(adapted);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchShows();
  }, []);

  if (loading) return <p>Se încarcă serialele... vă rugăm așteptați</p>;
  if (error) return <p>Eroare: {error}</p>;

  return (
    <div>
      <h2>Seriale populare</h2>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
        {shows.map((show) => (
          <MovieCard key={show.id} movie={show} />
        ))}
      </div>
    </div>
  );
}
