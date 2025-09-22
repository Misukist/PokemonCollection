import { createPokemons, deletePokemon, getPokemons, updatePokemon } from "../controllers/pokedex.controller.js";
import express from "express";

const router = express.Router();

router.get("/", getPokemons);
router.post("/create", createPokemons);
router.put("/:id", updatePokemon);
router.delete("/:id", deletePokemon);

export default router;