import "./favoris.css";
import FavorieButton from "../../components/FavorieButton/FavorieButton";

const Favoris = ({ favorites, addFavorite }) => {
  const characters = favorites.filter(
    (favorie) => favorie.type === "character",
  );
  const comics = favorites.filter((favorie) => favorie.type === "comic");

  const card = (favorie) => (
    <article className="favori-card" key={favorie._id}>
      <FavorieButton
        item={favorie}
        type={favorie.type}
        favorites={favorites}
        addFavorite={addFavorite}
      />
      <h3>{favorie.name}</h3>
    </article>
  );

  return (
    <main className="favoris">
      <div className="container">
        <h1>Mes favoris</h1>
        {favorites.length === 0 && <p>Aucun favori pour l'instant.</p>}

        {characters.length > 0 && (
          <section>
            <h2>Personnages</h2>
            <div className="favoris-list">{characters.map(card)}</div>
          </section>
        )}

        {comics.length > 0 && (
          <section>
            <h2>Comics</h2>
            <div className="favoris-list">{comics.map(card)}</div>
          </section>
        )}
      </div>
    </main>
  );
};

export default Favoris;
