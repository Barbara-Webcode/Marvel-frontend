import "./assets/fonts/fonts.css";
import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import ComicsCharacter from "./pages/ComicsCharacter/ComicsCharacter";
import Header from "./components/Header/Header";
import Comics from "./pages/Comics/Comics";
import Characters from "./pages/Characters/Characters";
import Favoris from "./pages/Favoris/Favoris";
import Cookies from "js-cookie";
import HomePage from "./pages/HomePage/HomePage";

// import Footer from "./components/Footer/Footer";

const App = () => {
  const [intro, setIntro] = useState(true);
  const [favorites, setFavorites] = useState(() => {
    const saved = Cookies.get("favorites");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    Cookies.set("favorites", JSON.stringify(favorites), { expires: 7 });
  }, [favorites]);

  const addFavorite = (item, type) => {
    setFavorites((prev) => {
      const exists = prev.some((favorie) => favorie._id === item._id);
      return exists
        ? prev.filter((favorie) => favorie._id !== item._id)
        : [...prev, { _id: item._id, type, name: item.name || item.title }];
    });
  };

  return (
    <>
      <Router>
        <Header intro={intro} />
        <Routes>
          <Route
            path="/"
            element={<HomePage intro={intro} setIntro={setIntro} />}
          />
          <Route
            path="/characters"
            element={
              <Characters favorites={favorites} addFavorite={addFavorite} />
            }
          />

          <Route
            path="/comics"
            element={<Comics favorites={favorites} addFavorite={addFavorite} />}
          />
          <Route path="/comics/:characterId" element={<ComicsCharacter />} />
          <Route
            path="/favoris"
            element={
              <Favoris favorites={favorites} addFavorite={addFavorite} />
            }
          />
          <Route
            path="*"
            element={
              <main>
                <div className="container">
                  <p>Erreur 404</p>
                </div>
              </main>
            }
          />
        </Routes>
        {/* <Footer /> */}
      </Router>
    </>
  );
};

export default App;
