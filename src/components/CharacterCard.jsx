import React from "react";

export default function CharacterCard({ character, accentColor, onClick }) {
  const { name, speciesName, birth_year } = character;

  return (
    <div
      onClick={onClick}
      className="relative group w-full max-w-sm h-96 rounded-2xl overflow-hidden mx-auto cursor-pointer transition-transform duration-500 hover:scale-105"
      style={{
        background: `radial-gradient(circle at 20% 30%, #0a0a0a 0%, #000 100%)`,
        border: `2px solid ${accentColor}`,
        boxShadow: `0 0 25px ${accentColor}80`,
      }}
    >
      {/* Starfield Background (now 1% brightness) */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(white_1px,transparent_1px)] [background-size:100px_100px] opacity-[0.001] animate-[twinkle_2s_ease-in-out_infinite]" />
        <div className="absolute inset-0 bg-[radial-gradient(white_1px,transparent_1px)] [background-size:200px_200px] opacity-[0.0005] animate-[twinkle_3s_ease-in-out_infinite_reverse]" />
        <div className="absolute inset-0 bg-[radial-gradient(white_1px,transparent_1px)] [background-size:300px_300px] opacity-[0.001] animate-[twinkle_2s_ease-in-out_infinite]" />
        <div className="absolute inset-0 bg-[radial-gradient(white_1px,transparent_1px)] [background-size:400px_400px] opacity-[0.0005] animate-[twinkle_3s_ease-in-out_infinite_reverse]" />
        <div className="absolute inset-0 bg-[radial-gradient(white_1px,transparent_1px)] [background-size:500px_500px] opacity-[0.001] animate-[twinkle_2s_ease-in-out_infinite]" />
        <div className="absolute inset-0 bg-[radial-gradient(white_1px,transparent_1px)] [background-size:600px_600px] opacity-[0.0005] animate-[twinkle_3s_ease-in-out_infinite_reverse]" />
        <div className="absolute inset-0 bg-[radial-gradient(white_1px,transparent_1px)] [background-size:700px_700px] opacity-[0.001] animate-[twinkle_2s_ease-in-out_infinite]" />
        <div className="absolute inset-0 bg-[radial-gradient(white_1px,transparent_1px)] [background-size:800px_800px] opacity-[0.0005] animate-[twinkle_3s_ease-in-out_infinite_reverse]" />
      </div>

      {/* Animated glow border */}
      <div
        className="absolute inset-0 rounded-2xl pointer-events-none animate-pulse"
        style={{
          boxShadow: `0 0 30px ${accentColor}50`,
        }}
      />

      {/* Image section */}
      <div className="h-1/2 overflow-hidden relative z-10">
        <img
          src={`https://picsum.photos/seed/${name}/400/400`}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>

      {/* Info section */}
      <div className="relative h-1/2 p-5 text-center flex flex-col justify-center z-10">
        <h2
          className="text-3xl font-extrabold bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(0,0,0,0.8)] animate-pulse"
          style={{
            backgroundImage: `linear-gradient(to right, ${accentColor}, #37145fff 90%)`,
          }}
        >
          {name}
        </h2>
        <p className="text-base text-gray-300 mt-1 tracking-wide">
          {speciesName}
        </p>
        <p className="text-sm text-gray-400">{birth_year}</p>

        {/* Hover inner glow */}
        <div
          className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            boxShadow: `inset 0 0 40px ${accentColor}60`,
          }}
        />
      </div>

      {/* Ambient cosmic overlay */}
      <div
        className="absolute inset-0 opacity-20 mix-blend-screen"
        style={{
          background: `radial-gradient(circle at 50% 70%, ${accentColor}30, transparent 70%)`,
        }}
      />

      {/* Twinkle animation keyframes */}
      <style>{`
        @keyframes twinkle {
          0%, 100% { opacity: 0.2; }
          50% { opacity: 0.5; }
        }
      `}</style>
    </div>
  );
}
