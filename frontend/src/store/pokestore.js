import {create} from 'zustand';

export const usePokeStore = create((set) => ({
    pokemons: [],
    setPokemons: (pokemons) => set({pokemons}),

    fetchPokemons: async () => {
        const res = await fetch("/api/pokemons");
        const data = await res.json();
        set({ pokemons: data.data});
    },

    
    postPokemon: async ({ name, rarity, image }) => {
    const res = await fetch("/api/pokemons/create", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name, rarity, image }),
    });

    if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.message || "Failed to add Pokémon");
    }

    const data = await res.json();
    console.log("palvelimen vastaus", data);

    set((state) => ({
      pokemons: [...state.pokemons, data.pokemon], 
    }));
   },

    // tee funktio updatelle 
    updatePokemon: async (pid, updatePokemon) => {
        const res = await fetch(`/api/pokemons/${pid}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(updatePokemon),
        });

        const data = await res.json();
        if (!data.success) return {success: false, message: data.message};

        //update ui ilman refreshiä 
        set(state => ({
            pokemons: state.pokemons.map(pokemon => pokemon._id === pid ? data.data : pokemon)
        }));


        return {success: true, message: data.message};
    },

    // tee funktio deletelle. 
    deletePokemon: async (id) => {
  try {
    const res = await fetch(`/api/pokemons/${id}`, {
      method: "DELETE",
    });

    if (!res.ok) {
      const errorData = await res.json();
      throw new Error(errorData.message || "Failed to delete Pokémon");
    }

    // Poistetaan pokémon state:sta
    set((state) => ({
      pokemons: state.pokemons.filter((p) => p._id !== id),
    }));
  } catch (error) {
    console.error("Error deleting Pokémon:", error);
    throw error;
  }
    },


}));