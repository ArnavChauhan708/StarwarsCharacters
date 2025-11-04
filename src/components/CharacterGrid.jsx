import React, { useState, useMemo } from "react";
import useCharacters from "../hooks/useCharacters";
import CharacterCard from "./CharacterCard";
import CharacterModal from "./CharacterModal";
import CharacterFilters from "./CharacterFilters";

export default function CharacterGrid() {
  const { characters, loading, error } = useCharacters();

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSpecies, setSelectedSpecies] = useState("");
  const [selectedHomeworld, setSelectedHomeworld] = useState("");
  const [selectedFilm, setSelectedFilm] = useState("");
  const [selectedCharacter, setSelectedCharacter] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const charactersPerPage = 8;

  const allSpecies = [...new Set(characters.map((c) => c.speciesName))];
  const allHomeworlds = [...new Set(characters.map((c) => c.homeworldName))];
  const allFilms = [
    ...new Set(characters.flatMap((c) => c.filmNames)),
  ];

  // Filtering
  const filteredCharacters = useMemo(() => {
    return characters.filter((char) => {
      const matchesSearch = char.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      const matchesSpecies = !selectedSpecies || char.speciesName === selectedSpecies;
      const matchesHomeworld =
        !selectedHomeworld || char.homeworldName === selectedHomeworld;
      const matchesFilm =
        !selectedFilm || char.filmNames.includes(selectedFilm);
      return matchesSearch && matchesSpecies && matchesHomeworld && matchesFilm;
    });
  }, [characters, searchTerm, selectedSpecies, selectedHomeworld, selectedFilm]);

  // Pagination
  const totalPages = Math.ceil(filteredCharacters.length / charactersPerPage);
  const currentCharacters = filteredCharacters.slice(
    (currentPage - 1) * charactersPerPage,
    currentPage * charactersPerPage
  );

  if (loading)
    return <p className="text-gray-400 text-center py-8">Loading characters...</p>;
  if (error)
    return <p className="text-red-400 text-center py-8">Error: {error}</p>;

  return (
    <div className="w-full max-w-7xl mx-auto px-6 py-10">
      <CharacterFilters
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        selectedSpecies={selectedSpecies}
        setSelectedSpecies={setSelectedSpecies}
        selectedHomeworld={selectedHomeworld}
        setSelectedHomeworld={setSelectedHomeworld}
        selectedFilm={selectedFilm}
        setSelectedFilm={setSelectedFilm}
        allSpecies={allSpecies}
        allHomeworlds={allHomeworlds}
        allFilms={allFilms}
      />

      {/* Grid */}
      <div className="grid gap-8 grid-cols-[repeat(auto-fit,minmax(260px,1fr))]">
        {currentCharacters.map((char) => (
          <CharacterCard
            key={char.url}
            character={char}
            accentColor={char.accentColor}
            onClick={() => setSelectedCharacter(char)}
          />
        ))}
      </div>

      {/* Pagination */}
      <div className="flex justify-center items-center gap-3 mt-10">
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage((p) => p - 1)}
          className="px-4 py-2 bg-gray-800 text-white rounded-md disabled:opacity-40 hover:bg-gray-700 transition"
        >
          ◀ Prev
        </button>
        <span className="text-gray-300 font-medium">
          Page {currentPage} of {totalPages}
        </span>
        <button
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage((p) => p + 1)}
          className="px-4 py-2 bg-gray-800 text-white rounded-md disabled:opacity-40 hover:bg-gray-700 transition"
        >
          Next ▶
        </button>
      </div>

      {/* Modal */}
      {selectedCharacter && (
        <CharacterModal
          character={selectedCharacter}
          onClose={() => setSelectedCharacter(null)}
        />
      )}
    </div>
  );
}
