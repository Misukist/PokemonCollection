import express from "express";
import dotenv from "dotenv";
import { connectDB } from './config/db.js';
import path from "path";

dotenv.config();


const app = express();
const PORT = process.env.PORT || 5000;

const __dirname = path.resolve();

app.use(express.json());
import pokemonRoutes from "./routes/pokemon.route.js"


app.use("/api/pokemons", pokemonRoutes);

if (process.env.NODE_ENV === "production") {
    app.use(express.static(path.join(__dirname, "/frontend/dist")));

    // Catch-all route regexillä
    app.get(/.*/, (req, res) => {
        res.sendFile(path.join(__dirname, "frontend", "dist", "index.html"));
    });
}


app.listen(PORT, () => {
    console.log(`Server started at http://localhost:${PORT}`);
    connectDB();
});