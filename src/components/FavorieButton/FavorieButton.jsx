import "./favorieButton.css";
import { CiHeart } from "react-icons/ci";
import { IoHeart } from "react-icons/io5";

const FavorieButton = ({ item, type, favorites, addFavorite }) => {
  const isFavorite = favorites.some((favorie) => favorie._id === item._id);

  return (
    <button
      className={isFavorite ? "heart active" : "heart"}
      aria-label={isFavorite ? "Retirer des favoris" : "Ajouter aux favoris"}
      onClick={() => addFavorite(item, type)}>
      {isFavorite ? <IoHeart /> : <CiHeart />}
    </button>
  );
};

export default FavorieButton;
