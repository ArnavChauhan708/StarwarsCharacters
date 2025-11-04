import { useEffect, useState } from "react";

export default function useCharacters() {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ✅ Use the same port as your Express proxy
  const API_BASE = "http://localhost:4000/proxy?url=";

  // Helper function for proxy requests
  async function fetchFromAPI(fullUrl) {
    const res = await fetch(`${API_BASE}${encodeURIComponent(fullUrl)}`);
    if (!res.ok) throw new Error(`Failed to fetch: ${fullUrl} (${res.status})`);
    return res.json();
  }

  useEffect(() => {
    async function fetchAllCharacters() {
      try {
        setLoading(true);
        let allCharacters = [];
        let nextPage = "https://swapi.dev/api/people/";

        // 🔁 Fetch all characters page by page
        while (nextPage) {
          const data = await fetchFromAPI(nextPage);
          allCharacters = [...allCharacters, ...data.results];
          nextPage = data.next;
        }

        // Collect unique related resource URLs
        const speciesUrls = [...new Set(allCharacters.flatMap(c => c.species))];
        const homeworldUrls = [...new Set(allCharacters.map(c => c.homeworld))];
        const filmUrls = [...new Set(allCharacters.flatMap(c => c.films))];

        const speciesMap = {};
        const homeworldMap = {};
        const filmMap = {};

        // 🌌 Fetch species names
        await Promise.all(
          speciesUrls.map(async (url) => {
            if (!url) return;
            const data = await fetchFromAPI(url);
            speciesMap[url] = data.name;
          })
        );

        // 🌍 Fetch homeworld names
        await Promise.all(
          homeworldUrls.map(async (url) => {
            if (!url) return;
            const data = await fetchFromAPI(url);
            homeworldMap[url] = data.name;
          })
        );

        // 🎬 Fetch film titles
        await Promise.all(
          filmUrls.map(async (url) => {
            if (!url) return;
            const data = await fetchFromAPI(url);
            filmMap[url] = data.title;
          })
        );

        // 🎨 Assign consistent color accents per species
        const speciesColors = {};
        let colorIndex = 0;

        const charactersWithDetails = allCharacters.map((char) => {
          const speciesUrl = char.species?.[0];
          const speciesName = speciesUrl
            ? speciesMap[speciesUrl] || "Unknown"
            : "Human";
          const homeworldName = homeworldMap[char.homeworld] || "Unknown";
          const filmNames = char.films.map((f) => filmMap[f] || "Unknown");

          if (!speciesColors[speciesName]) {
            speciesColors[speciesName] = `hsl(${(colorIndex * 47) % 360} 70% 55%)`;
            colorIndex++;
          }

          const accentColor = speciesColors[speciesName];

          return { ...char, speciesName, homeworldName, filmNames, accentColor };
        });

        setCharacters(charactersWithDetails);
      } catch (err) {
        console.error("Error fetching characters:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchAllCharacters();
  }, []);

  return { characters, loading, error };
}
