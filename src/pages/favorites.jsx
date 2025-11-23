import { useEffect, useState } from "react";
import { getFavorites } from "../utils/favorites";
import MovieCard from "../components/MovieCard";

export default function Favorites() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    setFavorites(getFavorites());
  }, []);

  return (
    <div>
      <h2>❤️ Favorite</h2>

      {favorites.length === 0 && <p>Nu ai adăugat încă nimic la favorite.</p>}

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "20px",
          marginTop: "20px",
        }}
      >
        {favorites.map((item) => (
          <MovieCard key={`${item.type}-${item.id}`} movie={item} />
        ))}
      </div>
    </div>
  );
}
