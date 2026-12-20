import "./homePage.css";
import SequenceAccueil from "../../components/SequenceAccueil/SequenceAccueil";
import { useEffect, useState } from "react";

const HomePage = ({ intro, setIntro }) => {
  const [step, setStep] = useState(0);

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

  if (intro && step === 0) {
    return <SequenceAccueil />;
  }
  return (
    <main>
      <h1>HomePage</h1>
    </main>
  );
};

export default HomePage;
