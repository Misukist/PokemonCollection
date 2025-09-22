import Pokemon from "../models/pokemon.js";

export const getPokemons = async (req, res) => {
    try {
        const pokemons = await Pokemon.find();
        res.json({ data: pokemons });
    } catch (error) {
        res.status(500).json({ error: error.message});
    }
};

export const createPokemons= async (req, res) => {
    try {
        const newPokemon = await Pokemon.create(req.body);
        res.status(201).json(newPokemon);
    } catch (error) {
        res.status(400).json({error: error.message});
    }
};

export const updatePokemon = async (req, res) => {
    try {
        const updatedPokemon = await Pokemon.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new: true, runValidators:true}
        );
        if (!updatedPokemon) {
            return res.status(404).json({error: "Pokemon not found"});
        }
        res.json({
            message: "Pokemon updated successfully",
            data: updatedPokemon
        });
    } catch (error) {
        res.status(400).json({error: error.message});
    }
};

export const deletePokemon = async (req, res) => {
    try {
        const deletedPokemon = await Pokemon.findByIdAndDelete(req.params.id);
        if (!deletedPokemon) {
            return res.status(404).json({ error: "Pokemon not found" });
        }
        res.json({ message: "Pokemon deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};