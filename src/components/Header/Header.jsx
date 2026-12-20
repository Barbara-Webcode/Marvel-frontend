import "./header.css";
import logo from "../../assets/img/logo.png";
import { Link, useNavigate } from "react-router-dom";
import { useEffect } from "react";

const Header = ({ intro }) => {
  const navigate = useNavigate();

  useEffect(() => {
    // force l'utilisateur à arriver sur la page d'accueil si intro est true
    if (intro) {
      navigate("/");
    }
  }, [intro, navigate]);

  //si intro en cours ne retourne pas de header:
  if (intro) {
    return null;
  }

  return (
    <header>
      <div className="container">
        <div className="header-top">
          <Link to="/">
            <img src={logo} alt="logo Marvel" />
          </Link>
        </div>
        <div className="header-bottom">
          <ul>
            <Link to="/characters">
              <li>Personnages</li>
            </Link>
            <Link to="/comics">
              <li>Comics</li>
            </Link>
            <Link to="/favoris">
              <li>Favoris</li>
            </Link>
          </ul>
        </div>
      </div>
    </header>
  );
};

export default Header;
