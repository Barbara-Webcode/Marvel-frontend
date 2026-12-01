import "./comicsCharacter.css";
import { useState, useEffect } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import IsLoading from "../../components/IsLoding/IsLoading";
import { API_URL } from "../../Config/config";

const ComicsCharacter = () => {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const { characterId } = useParams();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(`${API_URL}/comics/${characterId}`);

        setData(response.data);
        console.log(response.data);
        setIsLoading(false);
      } catch (error) {
        console.log(error.message);
      }
    };
    fetchData();
  }, [characterId]);

  if (isLoading || !data) {
    return (
      <main className="comicsCharacter">
        <div className="container">
          <IsLoading />
        </div>
      </main>
    );
  }

  const urlPictureCharacter = `${Object.values(data.thumbnail).join(".")}`;

  return (
    <main className="comicsCharacter">
      <div className="container container-caracter-comic">
        <section key={characterId} className="liste-character-comics">
          <div className="container-left">
            <div className="card-character">
              <h2>{data.name}</h2>
              <img
                className={
                  urlPictureCharacter.includes("image_not_available")
                    ? "img-not-available"
                    : "available"
                }
                src={urlPictureCharacter}
                alt={data.name}
              />
            </div>
          </div>
          <div className="container-right">
            {data.comics.map((comic) => {
              const urlPictureComic = `${Object.values(comic.thumbnail).join(".")}`;

              return (
                <div key={comic._id} className="card-caracter-comics">
                  <img
                    className={
                      urlPictureComic.includes("image_not_available")
                        ? "img-not-available"
                        : "available"
                    }
                    src={urlPictureComic}
                    alt={comic.title}
                  />
                  <div>
                    <h3>{comic.title}</h3>
                    <p>{comic.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
};

export default ComicsCharacter;
