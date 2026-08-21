import { useEffect, useState } from "react";
import { getPokemonByName } from "../services/pokemonService";

export default function Pokemon() {
  const [pokemon, setPokemon] = useState<any>(null);

  useEffect(() => {
    getPokemonByName("pikachu")
      .then(data => {
        setPokemon(data);
      })
      .catch(error => {
        console.error(error);
      });
  }, []);

  return (
    <div>
      {pokemon && (
        <>
          <h1>{pokemon.name}</h1>
          <img src={pokemon.sprites.front_default} alt={pokemon.name} />
        </>
      )}
    </div>
  );
}