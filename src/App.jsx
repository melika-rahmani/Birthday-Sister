import { useState, useEffect } from "react";
import RotatingText from "./components/RotatingText";
import BirthdayCake from "./components/BirthdayCake";
import SplashScreen from "./components/SplashScreen";
import Envelope from "./components/Envelope";

function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [isExiting, setIsExiting] = useState(false);

  const [showLetter, setShowLetter] = useState(false);

  useEffect(() => {
    let removeTimer;

    const exitTimer = setTimeout(() => {
      setIsExiting(true);

      removeTimer = setTimeout(() => {
        setShowSplash(false);
      }, 600);
    }, 6000);

    return () => {
      clearTimeout(exitTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  return (
    <>
      {/* {showSplash && <SplashScreen isExiting={isExiting} />} */}

      {showSplash ? (
        <SplashScreen isExiting={isExiting} />
      ) : (

      <div className="w-screen h-screen bg-[url('/bg.jpg')] bg-cover bg-center flex flex-col items-center justify-center">
        <div className="text-center text-[#d1264f]">
          <h1 className="text-5xl font-bold mb-4">
            Happy Birthday my dear Mina!
          </h1>
          <RotatingText />
        </div>

        <BirthdayCake />

        <button onClick={() => setShowLetter(true)} className="bg-[#d1264f] p-2 px-4 mt-6 rounded-lg text-white shadow-md transition-all duration-300 ease-in-out hover:-translate-y-1 hover:shadow-xl">
          Click here
        </button>

        <Envelope isOpen={showLetter} onClose={() => setShowLetter(false)} />


        {/* {showLetter && <Envelope />} */}
      </div>
      )}
    </>
  );
}

export default App;
