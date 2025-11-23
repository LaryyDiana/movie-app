// Cheia sub care salvăm favoritele în localStorage
const STORAGE_KEY = "favorite_items";

// Returnează lista curentă de favorite
export function getFavorites() {
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved ? JSON.parse(saved) : [];
}

// Salvează lista
export function saveFavorites(list) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

// Adaugă un item nou
export function addFavorite(item) {
  const favorites = getFavorites();

  // evităm duplicate
  if (!favorites.find((fav) => fav.id === item.id && fav.type === item.type)) {
    favorites.push(item);
    saveFavorites(favorites);
  }
}

// Șterge un item
export function removeFavorite(item) {
  let favorites = getFavorites();
  favorites = favorites.filter(
    (fav) => !(fav.id === item.id && fav.type === item.type)
  );
  saveFavorites(favorites);
}

// Verifică dacă este favorit
export function isFavorite(item) {
  const favorites = getFavorites();
  return favorites.some((fav) => fav.id === item.id && fav.type === item.type);
}
