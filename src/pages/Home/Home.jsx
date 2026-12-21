import "./home.css";
import SequenceAccueil from "../../components/SequenceAccueil/SequenceAccueil";
import { useEffect, useState, useRef } from "react";
import spiderman from "../../assets/img/spider.jpg";
// Le composant qui dessine la fumée animée sur un canvas
import SmokeCanvas from "./SmokeCanvas";
import { useNavigate } from "react-router-dom"; // en haut du fichier

const Home = ({ intro, setIntro }) => {
  const [step, setStep] = useState(5);
  const navigate = useNavigate();

  // leftRef la lampe torche ne concerne que home-left.
  const leftRef = useRef(null);
  // La fumée sur tout le main
  const homeRef = useRef(null);

  // Affichage de la séquence d'accueil 3sec
  useEffect(() => {
    if (intro && step < 1) {
      const timer = setTimeout(() => {
        setStep((prev) => {
          return prev + 1;
        });
      }, 3000);
      // Nettoyage : si le composant disparaît avant la fin des 3 secondes, on annule le minuteur.
      return () => clearTimeout(timer);
    } else {
      setIntro(false);
    }
  }, [step, intro, setIntro]);

  if (intro && step === 0) {
    return <SequenceAccueil />;
  }
  // Lampe torche : on suit la souris dans la zone de gauche

  const handlePointerMove = (event) => {
    // Sur écran tactile, il n'y a pas de curseur à suivre : on ignore
    if (event.pointerType === "touch") return;

    // getBoundingClientRect() donne la position et la taille de la div
    const rectangle = leftRef.current.getBoundingClientRect();

    // event.clientX et Y donnent la position de la souris dans la FENÊTRE.
    // En soustrayant la position de la div, on obtient la position de la souris: left = distance au bord gauche
    // DANS la div : 0px = son coin haut gauche.
    const mouseX = event.clientX - rectangle.left;
    const mouseY = event.clientY - rectangle.top;
    // On envoie ces coordonnées au CSS sous forme de variables.
    // Le CSS s'en sert pour placer le centre du cercle lumineux (le masque).
    leftRef.current.style.setProperty("--mouse-x", `${mouseX}px`);
    leftRef.current.style.setProperty("--mouse-y", `${mouseY}px`);

    // On allume la lampe : l'image éclairée devient visible dans le cercle.
    leftRef.current.style.setProperty("--reveal-opacity", "1");
  };

  // Quand la souris sort de la zone de gauche, on éteint la lampe.
  // Grâce à la transition CSS, l'image retourne doucement dans l'ombre.
  const handlePointerLeave = () => {
    if (leftRef.current) {
      leftRef.current.style.setProperty("--reveal-opacity", "0");
    }
  };
  return (
    <main className="home container" ref={homeRef}>
      {/* La fumée sort de home-left */}
      {/* Calque 3 : la fumée animée, dessinée sur un canvas.
            - stageRef : la zone où écouter la souris et dont copier la taille
            - intensity : opacité de la fumée, de 0 à 100
            - enabled : true = fumée activée */}
      <SmokeCanvas stageRef={homeRef} intensity={78} enabled={true} />
      {/* Partie de gauche : image + lampe + fumée */}
      <div
        className="home-left"
        ref={leftRef} // React range cette div dans leftRef.current
        onPointerMove={handlePointerMove} // déclenché à chaque mouvement de souris
        onPointerLeave={handlePointerLeave} // déclenché quand la souris sort
      >
        {/* Calque 1 : l'image assombrie, toujours visible en fond */}
        <img
          src={spiderman}
          alt="Picture spiderman"
          className="home-img-shadow"
        />
        {/* Calque 2 : la même image en pleine lumière, posée par-dessus.
            Le masque CSS ne la laisse voir que dans un cercle autour de la souris.
            */}
        <img
          className="home-img-reveal"
          src={spiderman}
          alt=""
          aria-hidden="true"
        />
      </div>

      <div className="home-right">
        <div className="home-right-container">
          <h1>
            Minuit à New York. Les Sinister Six se sont évadés de la prison du
            Raft. Spider-Man ne peut pas les arrêter seul…
          </h1>
          <h2>Choisis ton allié et rejoins le combat !</h2>
          <button
            onClick={() => {
              navigate("/characters");
            }}>
            Choisir mon héros
          </button>
        </div>
      </div>
    </main>
  );
};

export default Home;
