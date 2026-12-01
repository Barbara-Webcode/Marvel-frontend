import "./sequenceAccueil.css";
import logo from "../../assets/img/logo.png";

const SequenceAccueil = () => {
  return (
    <main className="sequence-accueil container">
      <h1> Venez découvrir l'univers de </h1>
      <img src={logo} alt="logo Marvel" />
    </main>
  );
};

export default SequenceAccueil;
