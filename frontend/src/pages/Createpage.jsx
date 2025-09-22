import { Text, Box, VStack, Input, Container, Button} from "@chakra-ui/react";
import { useColorModeValue, useToast } from "@chakra-ui/react";
import { usePokeStore } from "../store/pokestore";
import { useState } from "react";


export default function CreatePage() {
  const [name, setName] = useState("");
  const [rarity, setRarity] = useState("");
  const [image, setImage] = useState("");

  const toast = useToast()

  const postPokemon = usePokeStore((state) => state.postPokemon);

  const handleSubmit = async () => {
    try {
        await postPokemon({ name, rarity, image });
        // Tyhjennetään inputit halutessa
        setName("");
        setRarity("");
        setImage("");
    } catch (error) {
        console.error("Error adding Pokemon", error);
        throw error;
    }
  };

    
    return (
        <Container maxW={"container.sm"}>
            <Box w="300px" mx="auto" textAlign="center" mb={6}>
                        <Text
                            bgGradient="linear(to-r, #ff1c1c, #ffcb05)"
                            bgClip="text"
                            fontSize="6xl"
                            fontWeight="bold"
                            textAlign="center"
                        >
                            Create
                        </Text>
            </Box>
            <VStack>
                <Box w={"full"} bg={useColorModeValue("white", "gray.800")} p={6} rounded={"lg"} shadow={"md"}>
                    <VStack spacing={6} >
                        <Input placeholder= 'name' size='lg' value ={name} onChange={(e) => setName(e.target.value)}/>
                        <Input placeholder= 'rarity' size='lg' value={rarity} onChange={(e) => setRarity(e.target.value)}/>
                        <Input placeholder= 'image url' size='lg' value={image} onChange={(e) => setImage(e.target.value)}/>
                        <Button colorScheme='orange'  w='full' 
                            onClick={() =>
                                toast.promise(handleSubmit(), {
                                loading: { title: "Adding Pokémon", description: "Please wait..." },
                                success: { title: "Success!", description: "Pokémon added to your collection." },
                                error: { title: "Error", description: "Something went wrong." },
                                })
                            }
                        > 
                        Add Product
                        </Button>
                    </VStack>
                </Box>
            </VStack>
        </Container>
        
    );
}