import React from "react";

export default function CharacterFilters({
  searchTerm,
  setSearchTerm,
  selectedSpecies,
  setSelectedSpecies,
  selectedHomeworld,
  setSelectedHomeworld,
  selectedFilm,
  setSelectedFilm,
  allSpecies,
  allHomeworlds,
  allFilms,
}) {
  return (
    <div className="relative flex flex-wrap gap-4 justify-center mb-10 z-10">
      {/* Background glow line */}
      <div className="absolute inset-0 opacity-20 bg-gradient-to-r from-blue-500 via-purple-600 to-pink-500 blur-3xl rounded-full -z-10" />

      {/* Search Bar */}
      <div className="relative group">
        <input
          type="text"
          placeholder="🔍 Search by name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="px-4 py-2 rounded-lg bg-black/60 text-white border border-transparent
                     focus:outline-none focus:ring-2 focus:ring-purple-500/70
                     transition-all duration-300 w-56 text-center placeholder-gray-400
                     hover:border-purple-400/40"
        />
        <div className="absolute inset-0 rounded-lg pointer-events-none opacity-0 group-hover:opacity-100 transition duration-500"
          style={{ boxShadow: "0 0 20px rgba(168, 85, 247, 0.3)" }}
        />
      </div>

      {/* Filter Dropdowns */}
      {[{
        label: "All Species",
        value: selectedSpecies,
        setter: setSelectedSpecies,
        options: allSpecies
      }, {
        label: "All Homeworlds",
        value: selectedHomeworld,
        setter: setSelectedHomeworld,
        options: allHomeworlds
      }, {
        label: "All Films",
        value: selectedFilm,
        setter: setSelectedFilm,
        options: allFilms
      }].map((filter, i) => (
        <div key={i} className="relative group">
          <select
            value={filter.value}
            onChange={(e) => filter.setter(e.target.value)}
            className="px-4 py-2 rounded-lg bg-black/60 text-white border border-transparent
                       focus:outline-none focus:ring-2 focus:ring-pink-500/70
                       transition-all duration-300 w-52 text-center
                       hover:border-pink-400/40 cursor-pointer"
          >
            <option value="">{filter.label}</option>
            {filter.options.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>

          {/* Subtle neon hover ring */}
          <div
            className="absolute inset-0 rounded-lg pointer-events-none opacity-0 group-hover:opacity-100 transition duration-500"
            style={{ boxShadow: "0 0 20px rgba(236, 72, 153, 0.3)" }}
          />
        </div>
      ))}
    </div>
  );
}
