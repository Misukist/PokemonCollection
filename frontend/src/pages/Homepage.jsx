import { Text, Box, SimpleGrid } from "@chakra-ui/react";
import { usePokeStore } from "../store/pokestore";
import { useEffect } from "react";
import PokeCard from "../components/PokeCard";

const HomePage = () => {
  const { pokemons, fetchPokemons } = usePokeStore();

  useEffect(() => {
    fetchPokemons();
  }, [fetchPokemons]);

  return (
    <Box maxW="1200px" mx="auto" p={6}>
      <Box w="300px" mx="auto" textAlign="center" mb={10}>
        <Text
          bgGradient="linear(to-r, #ff1c1c, #ffcb05)"
          bgClip="text"
          fontSize="6xl"
          fontWeight="bold"
          textAlign="center"
        >
          Collection
        </Text>
      </Box>

      <SimpleGrid columns={{ base: 1, sm: 2, md: 3 }} spacing={6}>
        {pokemons &&
          pokemons.map(
            (pokemon) => pokemon && <PokeCard key={pokemon._id} pokemon={pokemon} />
          )}
      </SimpleGrid>
    </Box>
  );
};

export default HomePage;
