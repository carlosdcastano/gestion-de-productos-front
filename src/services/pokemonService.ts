const API_URL = "https://pokeapi.co/api/v2/pokemon";

export async function getPokemonByName(name: string){

  const res = await fetch(`${API_URL}/${name}`)

  if (!res.ok) {

    throw new Error('no se encontro el vale está peddio') 
  }
  const data = await res.json()
  
  return data

}
