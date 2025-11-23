import { useEffect, useState } from "react";
import { getTrendingEndpoint } from "../api/tmdbEndpoints";
import { adaptTMDBList } from "../api/tmdbAdaptors";
import MovieCard from "./MovieCard";
import "./Trending.css";

export default function TrendingList() {
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      setLoading(true);

      const url = getTrendingEndpoint(page);
      const response = await fetch(url);
      const data = await response.json();

      const adapted = adaptTMDBList(data);
      setItems(adapted);

      setLoading(false);
    }

    load();
  }, [page]);

  if (loading) return <p>Loading trending...</p>;

  const hero = items[0]; // primul element devine banner

  return (
    <div className="trending-container">
      {/* BANNER */}
      {hero && (
        <div
          className="trending-banner"
          style={{
            backgroundImage: `url(${hero.backdrop})`,
          }}
        >
          <div className="banner-overlay"></div>

          <div className="banner-content">
            <h1>{hero.title}</h1>
            <p>{hero.overview?.slice(0, 200)}...</p>
            <button className="banner-btn">Vezi detalii</button>
          </div>
        </div>
      )}

      {/* GRID DE CARDURI */}
      <h2 className="trending-title">🔥 Trending azi</h2>

      <div className="trending-grid">
        {items.map((item) => (
          <MovieCard key={item.id} movie={item} />
        ))}
      </div>

      {/* PAGINATIE */}
      <div className="pagination">
        <button onClick={() => setPage((p) => Math.max(1, p - 1))}>
          ◀ Prev
        </button>
        <span style={{ margin: "0 15px" }}>Page {page}</span>
        <button onClick={() => setPage((p) => p + 1)}>Next ▶</button>
      </div>
    </div>
  );
}
