import React, { useEffect, useState } from "react";

export default function CharacterModal({ character, onClose }) {
  const [details, setDetails] = useState(null);
  const [homeworld, setHomeworld] = useState(null);

  useEffect(() => {
    async function fetchDetails() {
      try {
        const res = await fetch(character.url);
        const data = await res.json();
        setDetails(data);

        const homeworldRes = await fetch(data.homeworld);
        const hw = await homeworldRes.json();
        setHomeworld(hw);
      } catch (err) {
        console.error("Error fetching character details:", err);
      }
    }

    fetchDetails();
  }, [character]);

  return (
    <div
      className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 backdrop-blur-sm animate-fadeInFast px-4 overflow-hidden"
      onClick={onClose}
    >
      {/* Ambient glow layers */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,rgba(99,102,241,0.08),transparent_70%),radial-gradient(circle_at_70%_60%,rgba(236,72,153,0.08),transparent_70%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(255,255,255,0.04)_25%,transparent_25%,transparent_50%,rgba(255,255,255,0.04)_50%,rgba(255,255,255,0.04)_75%,transparent_75%,transparent)] [background-size:200%_200%] opacity-10 animate-[glowShift_12s_linear_infinite]" />
      </div>

      {/* Modal */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative bg-gray-900/95 text-white rounded-2xl w-[95%] sm:w-[80%] md:w-[60%] lg:w-[40%] border-2 p-6 shadow-lg overflow-y-auto backdrop-blur-md transform transition-all duration-300 hover:scale-[1.02] max-h-[85vh]"
        style={{
          borderColor: character.accentColor,
          boxShadow: `0 0 25px ${character.accentColor}`,
        }}
      >
        {/* Hide scrollbar visually */}
        <style>{`
          .no-scrollbar::-webkit-scrollbar { display: none; }
          .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
          @keyframes glowShift {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
          @keyframes slideLight {
            0% { transform: translateX(-100%); opacity: 0.1; }
            50% { opacity: 0.3; }
            100% { transform: translateX(100%); opacity: 0.1; }
          }
        `}</style>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-4 text-gray-400 hover:text-white text-2xl font-bold z-10 cursor-pointer"
          style={{ color: character.accentColor }}
        >
          ✖
        </button>

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center space-y-5 no-scrollbar">
          {!details ? (
            <p className="text-gray-400 text-center pt-6">Loading details...</p>
          ) : (
            <>
              <h2
                className="text-3xl font-extrabold text-center tracking-wide"
                style={{
                  background: `linear-gradient(to right, ${character.accentColor}, #37145fff 90%)`,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                {details.name}
              </h2>

              <div className="w-4/5 rounded-xl overflow-hidden shadow-md">
                <img
                  src={`https://picsum.photos/seed/${details.name}/400/250`}
                  alt={details.name}
                  className="w-full h-56 object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>

              <div className="w-full bg-gray-800/40 rounded-lg p-4 space-y-3 text-center">
                <h3
                  className="text-3xl font-extrabold text-center tracking-wide"
                style={{
                  background: `linear-gradient(to right, ${character.accentColor}, #37145fff 90%)`,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                  Details
                </h3>
                <ul className="space-y-1 text-gray-300 text-base">
                  <li><strong>Height:</strong> {details.height / 100} m</li>
                  <li><strong>Mass:</strong> {details.mass} kg</li>
                  <li><strong>Birth Year:</strong> {details.birth_year}</li>
                  <li><strong>Films:</strong> {details.films.length}</li>
                  <li><strong>Date Added:</strong> {new Date().toLocaleDateString("en-GB")}</li>
                </ul>
              </div>

              {homeworld && (
                <div className="w-3/4 bg-gray-800/40 rounded-lg p-4 space-y-2 text-center">
                  <h3
                    className="text-3xl font-extrabold text-center tracking-wide"
                style={{
                  background: `linear-gradient(to right, ${character.accentColor}, #37145fff 90%)`,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                    Homeworld
                  </h3>
                  <p><strong>Name:</strong> {homeworld.name}</p>
                  <p><strong>Terrain:</strong> {homeworld.terrain}</p>
                  <p><strong>Climate:</strong> {homeworld.climate}</p>
                  <p><strong>Population:</strong> {homeworld.population}</p>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
