import React, { useState } from "react";
import CharacterGrid from "./components/CharacterGrid";
import CharacterModal from "./components/CharacterModal";
import Login from "./components/Login";
import { AuthProvider, useAuth } from "./context/AuthContext";
import "./index.css";

function AppContent() {
  const [selectedCharacter, setSelectedCharacter] = useState(null);
  const { user, logout } = useAuth();

  // 🔐 If no user is logged in → show Login screen
  if (!user) return <Login />;

  return (
    <main className="min-h-screen relative overflow-hidden flex flex-col items-center text-white px-4 sm:px-8 lg:px-20 py-12">
      {/* --- Layer 1: Deep Space Gradient --- */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-[#0b0018] to-[#02010a]" />

      {/* --- Layer 2: Nebula Glow --- */}
      <div className="absolute inset-0 mix-blend-screen opacity-40 bg-[radial-gradient(ellipse_at_30%_40%,rgba(99,102,241,0.15),transparent_70%),radial-gradient(ellipse_at_70%_60%,rgba(236,72,153,0.15),transparent_70%)]" />

      {/* --- Layer 3: Multi-Depth Starfield --- */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(white_1px,transparent_1px)] [background-size:100px_100px] opacity-[0.001] animate-[twinkle_2s_ease-in-out_infinite]" />
        <div className="absolute inset-0 bg-[radial-gradient(white_1px,transparent_1px)] [background-size:200px_200px] opacity-[0.0005] animate-[twinkle_3s_ease-in-out_infinite_reverse]" />
        <div className="absolute inset-0 bg-[radial-gradient(white_1px,transparent_1px)] [background-size:130px_130px] opacity-[0.001] animate-[twinkle_2s_ease-in-out_infinite]" />
        <div className="absolute inset-0 bg-[radial-gradient(white_1px,transparent_1px)] [background-size:140px_140px] opacity-[0.0005] animate-[twinkle_3s_ease-in-out_infinite_reverse]" />
        <div className="absolute inset-0 bg-[radial-gradient(white_1px,transparent_1px)] [background-size:150px_150px] opacity-[0.001] animate-[twinkle_2s_ease-in-out_infinite]" />
        <div className="absolute inset-0 bg-[radial-gradient(white_1px,transparent_1px)] [background-size:60px_60px] opacity-[0.0005] animate-[twinkle_3s_ease-in-out_infinite_reverse]" />
        <div className="absolute inset-0 bg-[radial-gradient(white_1px,transparent_1px)] [background-size:70px_70px] opacity-[0.001] animate-[twinkle_2s_ease-in-out_infinite]" />
        <div className="absolute inset-0 bg-[radial-gradient(white_1px,transparent_1px)] [background-size:80px_80px] opacity-[0.0005] animate-[twinkle_3s_ease-in-out_infinite_reverse]" />
      </div>

      {/* --- Layer 4: Light Sweep --- */}
      <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(120deg,transparent_40%,rgba(255,255,255,0.04)_50%,transparent_60%)] animate-[sweep_12s_linear_infinite]" />

      {/* --- Header (with Logout) --- */}
      <header className="relative z-20 flex justify-between items-center w-full max-w-7xl mb-10">
        <h1 className="text-3xl font-bold text-yellow-300 drop-shadow-[0_0_10px_rgba(255,215,0,0.4)]">
          
        </h1>
        <button
  onClick={logout}
  className="relative overflow-hidden px-6 py-2 rounded-lg font-semibold text-white uppercase tracking-wider
             bg-gradient-to-r from-red-700 via-red-600 to-rose-700
             shadow-[0_0_15px_rgba(239,68,68,0.4)]
             hover:shadow-[0_0_25px_rgba(239,68,68,0.8)]
             hover:scale-105 active:scale-95
             transition-all duration-300 ease-out"
>
  <span className="relative z-10">Logout</span>

  {/* Animated energy sweep */}
  <span className="absolute inset-0 bg-[linear-gradient(120deg,transparent,rgba(255,255,255,0.35),transparent)] 
                  bg-[length:250%_100%] animate-[energy_2s_linear_infinite]" />

  {/* Outer pulse ring */}
  <span
    className="absolute inset-0 rounded-lg pointer-events-none animate-[pulse_2s_ease-in-out_infinite]"
    style={{ boxShadow: "0 0 25px rgba(239,68,68,0.3)" }}
  />

  <style>{`
    @keyframes energy {
      0% {
        background-position: 200% 0;
      }
      100% {
        background-position: -200% 0;
      }
    }
    @keyframes pulse {
      0%, 100% {
        opacity: 0.4;
        transform: scale(1);
      }
      50% {
        opacity: 0.8;
        transform: scale(1.05);
      }
    }
  `}</style>
</button>

      </header>

      {/* --- Main Section --- */}
      <section className="relative z-10 w-full max-w-7xl flex flex-col items-center text-center space-y-10">
        <h2
          className="relative text-5xl sm:text-6xl font-extrabold text-center 
            bg-gradient-to-r from-yellow-300 via-amber-400 to-yellow-600 
            bg-clip-text text-transparent 
            drop-shadow-[0_0_20px_rgba(255,215,0,0.4)]
            tracking-wide leading-tight select-none overflow-hidden"
        >
          <span className="inline-block bg-[linear-gradient(120deg,transparent,rgba(255,255,255,0.8),transparent)] bg-[length:200%_100%] animate-[shine_2.5s_linear_infinite] bg-clip-text text-transparent">
            ✨ Star Wars Characters ✨
          </span>
        </h2>

        {/* Character Grid */}
        <CharacterGrid onSelectCharacter={setSelectedCharacter} />

        {/* Character Modal */}
        {selectedCharacter && (
          <CharacterModal
            character={selectedCharacter}
            onClose={() => setSelectedCharacter(null)}
          />
        )}
      </section>

      {/* --- Animation Keyframes --- */}
      <style>{`
        @keyframes twinkle {
          0%, 100% { opacity: 0.2; }
          50% { opacity: 0.5; }
        }
        @keyframes sweep {
          0% { transform: translateX(-100%) translateY(-100%) rotate(15deg); }
          100% { transform: translateX(100%) translateY(100%) rotate(15deg); }
        }
        @keyframes shine {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
      `}</style>
    </main>
  );
}

// Wrap everything with AuthProvider
export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
