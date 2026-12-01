import { useState, useEffect } from "react";

function Envelope({ isOpen, onClose }) {
  const [showEnvelope, setShowEnvelope] = useState(false);
  const [paperUp, setPaperUp] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setShowEnvelope(false);
      setPaperUp(false);
      return;
    }
    const entranceTimer = setTimeout(() => {
      setShowEnvelope(true);
    }, 100);

    const paperTimer = setTimeout(() => {
      setPaperUp(true);
    }, 1200);

    return () => {
      clearTimeout(entranceTimer);
      clearTimeout(paperTimer);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex min-h-screen items-center justify-center bg-black/50"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`relative mx-4 flex h-80 w-96 items-end justify-center transition-all duration-700 ease-out ${
          showEnvelope ? "scale-100 opacity-100" : "scale-90 opacity-0"
        }`}
      >
        {/* Letter Paper */}
        <div
          className={`absolute bottom-0 z-10 h-93 w-80 rounded-md bg-white p-6 shadow-lg transition-transform duration-[1800ms] ease-in-out ${
            paperUp ? "-translate-y-36" : "translate-y-0"
          }`}
        >
          <h2 className="text-center text-xl font-bold text-[#d1264f]">
            HBD MY DEAR SIS
          </h2>

          <p className="mt-4 text-center leading-7 text-gray-600">
            So lucky to be your sister and so unlucky not to get to see you
            every day! <br />
            Wish you a happy life filled with love, laughter and everything your
            heart desires...
          </p>

          <p className="mt-3 text-center leading-7 text-gray-600">
            Miss U so much...
            <br />
            XOXO
          </p>

          <p className="mt-4 text-center font-semibold text-[#d1264f]">
            With Love 💗
          </p>
        </div>

        {/* Envelope Body */}
        <div className="absolute bottom-0 z-20 h-40 w-full rounded-b-xl bg-[#de617c]" />

        {/* Fixed Envelope Flap */}
        <div className="absolute bottom-16 z-30 h-24 w-full bg-[#d1264f] [clip-path:polygon(0_0,100%_0,50%_100%)]" />
      </div>
    </div>
  );
}

export default Envelope;
