import "./comics.css";
import spiderman from "../../assets/img/spiderman.5.png";
import { useState, useEffect } from "react";
import axios from "axios";
import IsLoading from "../../components/IsLoding/IsLoading";
import { IoSearchSharp } from "react-icons/io5";
import Pagination from "../../components/Pagination/Pagination";
import Modal from "../../components/Modal/Modal";
import FavorieButton from "../../components/FavorieButton/FavorieButton";
import { API_URL } from "../../Config/config";

const limit = 49;

const Comics = ({ favorites, addFavorite }) => {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [title, setTitle] = useState("");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const skip = (page - 1) * limit;
        const response = await axios.get(
          `${API_URL}/comics?title=${encodeURIComponent(title)}&skip=${skip}&limit=${limit}`,
        );
        setData(response.data);
        // console.log("Comics: ", response.data);
      } catch (error) {
        console.log(error.message);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, [title, page]);

  const totalPages = data ? Math.ceil(data.count / limit) : 0;

  return (
    <main className="comics">
      <div className="spider">
        <img src={spiderman} alt="picture spiderman" />
      </div>
      {isLoading ? (
        <IsLoading />
      ) : (
        <section className="container comic">
          <h1>Explorer les Bandes dessinées</h1>
          <div className="search">
            <label htmlFor="album">
              Rechercher vos bandes dessinées préférées
            </label>
            <div className="header-icon">
              <div className="icon">
                <IoSearchSharp />
              </div>
              <input
                type="text"
                id="album"
                value={title}
                onChange={(event) => {
                  setTitle(event.target.value);
                  setPage(1);
                }}
              />
            </div>
          </div>

          <div className="container-comics">
            {data.results.map((comic) => {
              const urlPictureComic = `${Object.values(comic.thumbnail).join(".")}`;
              return (
                <article key={comic._id}>
                  <FavorieButton
                    item={comic}
                    type="comic"
                    favorites={favorites}
                    addFavorite={addFavorite}
                  />
                  <h2>{comic.title}</h2>

                  <img
                    className={
                      urlPictureComic.includes("image_not_available")
                        ? "img-not-available"
                        : "available"
                    }
                    src={urlPictureComic}
                    alt={comic.title}
                  />
                  <p className="description" onClick={() => setSelected(comic)}>
                    {comic.description}
                  </p>
                </article>
              );
            })}
          </div>
          <Pagination
            page={page}
            setPage={setPage}
            totalPages={totalPages}
            jump={100}
          />
        </section>
      )}
      {selected && <Modal item={selected} onClose={() => setSelected(null)} />}
    </main>
  );
};

export default Comics;
