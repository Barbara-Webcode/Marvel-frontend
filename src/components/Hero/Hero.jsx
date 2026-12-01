import "./hero.css";
import imgHero from "../../assets/img/avangers2.png";

const Hero = () => {
  return (
    <main className="hero container">
      <img src={imgHero} alt="picture Avanger" />
    </main>
  );
};

export default Hero;
