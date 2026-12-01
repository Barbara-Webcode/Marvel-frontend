import "./characters.css";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import SequenceAccueil from "../../components/SequenceAccueil/SequenceAccueil";
import axios from "axios";
import IsLoading from "../../components/IsLoding/IsLoading";
import Hero from "../../components/Hero/Hero";
import { IoSearchSharp } from "react-icons/io5";
import Pagination from "../../components/Pagination/Pagination";
import Modal from "../../components/Modal/Modal";
import FavorieButton from "../../components/FavorieButton/FavorieButton";
import { API_URL } from "../../Config/config";

const limit = 12;

const Characters = ({ intro, setIntro, favorites, addFavorite }) => {
  const [step, setStep] = useState(0);
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [name, setName] = useState("");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    if (intro && step < 1) {
      const timer = setTimeout(() => {
        setStep((prev) => {
          return prev + 1;
        });
      }, 3000);
      return () => clearTimeout(timer);
    } else {
      setIntro(false);
    }
  }, [step, intro, setIntro]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const skip = (page - 1) * limit;
        const response = await axios.get(
          `${API_URL}/characters?name=${encodeURIComponent(name)}&skip=${skip}&limit=${limit}`,
          // gère les espaces
        );

        setData(response.data);
        // console.log(response.data); //ok

        setIsLoading(false);
      } catch (error) {
        console.log(error.message);
        // pour éviter que le loader tourne indéfiniment si le backend est eteint
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, [name, page]);

  if (isLoading) {
    return <IsLoading />;
  }
  if (intro && step === 0) {
    return <SequenceAccueil />;
  }
  const totalPages = Math.ceil(data.count / limit);

  return (
    <>
      <Hero />

      <main className="characters">
        <section className="characters-container">
          <h1>Nos nombreux héros , rien que pour vous ...</h1>
          <div className="search">
            <label htmlFor="hero">Rechercher vos héros favoris :</label>
            <div className="header-icon">
              <div className="icon">
                <IoSearchSharp />
              </div>
              <input
                type="text"
                id="hero"
                value={name}
                onChange={(event) => {
                  setName(event.target.value);
                  setPage(1);
                }}
              />
            </div>
          </div>
          <div className="wrapper">
            <div className="viewport">
              {data.results.map((character) => {
                const urlPictureCharacter = `${Object.values(character.thumbnail).join(".")}`;
                return (
                  <article className="character-article" key={character._id}>
                    <FavorieButton
                      item={character}
                      type="character"
                      favorites={favorites}
                      addFavorite={addFavorite}
                    />
                    <h2>{character.name}</h2>
                    <Link to={`/comics/${character._id}`}>
                      <img
                        className={
                          urlPictureCharacter.includes("image_not_available")
                            ? "img-not-available"
                            : "available"
                        }
                        src={urlPictureCharacter}
                        alt={character.name}
                      />
                    </Link>
                    <p
                      className="description"
                      onClick={() => setSelected(character)}>
                      {character.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
          <Pagination page={page} setPage={setPage} totalPages={totalPages} />
        </section>
        {selected && (
          <Modal item={selected} onClose={() => setSelected(null)} />
        )}
      </main>
    </>
  );
};

export default Characters;
