import {
  Box,
  Button,
  Image,
  Input,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  Text,
  useColorModeValue,
  useDisclosure,
  useToast,
  VStack,
  Flex
} from "@chakra-ui/react";
import { BiSolidCalendarEdit, BiSolidCalendarX } from "react-icons/bi";
import { usePokeStore } from "../store/pokestore";
import { useState } from "react";

const PokeCard = ({ pokemon }) => {
  const toast = useToast(); 
  const { deletePokemon, updatePokemon } = usePokeStore();
  const [updatedPokemon, setUpdatedPokemon] = useState(pokemon);
  const { isOpen, onOpen, onClose } = useDisclosure();

  const handleOpen = () => {
    setUpdatedPokemon(pokemon); // Aseta modalin inputit ajantasaisiksi
    onOpen();
  };

  const handleCancel = () => {
    setUpdatedPokemon(pokemon); // Palauttaa alkuperäiset tiedot
    onClose(); // Sulkee modaalin
  };

  const handleUpdatePokemon = async () => {
  try {
    const updatePromise = updatePokemon(pokemon._id, updatedPokemon);

    await toast.promise(updatePromise, {
      loading: { title: "Updating Pokémon", description: "Please wait..." },
      success: { title: "Success", description: "Pokémon updated successfully!" },
      error: { title: "Error", description: "Something went wrong." }
    });

    onClose(); // sulkee modaalin onnistuneen päivityksen jälkeen
  } catch (err) {
    console.error("Update failed:", err);
  }
};

  return (
    <Box
      display="inline-block"
      position="relative"
      bg={useColorModeValue("white", "gray.700")}
      borderRadius="md"
      shadow="md"
      overflow="hidden"
      cursor="pointer"
      transition="all 0.3s"
      _hover={{ transform: "scale(1.05)", shadow: "lg" }}
      role="group"
    >
      <Flex
        position="absolute"
        top={2}
        right={2}
        gap={2}
        pointerEvents="auto"
        opacity={{ base: 1, md: 0 }}
        transition="opacity 0.3s"
        _groupHover={{ opacity: { base: 1, md: 1 } }}
      >
        <Button size="sm" colorScheme="orange" onClick={handleOpen}>
          <BiSolidCalendarEdit fontSize="30px" />
        </Button>
        <Button size="sm" colorScheme="red" onClick={() => deletePokemon(pokemon._id)}>
          <BiSolidCalendarX fontSize="30px" />
        </Button>
      </Flex>

      <Image
        src={pokemon.image}
        alt={pokemon.name}
        w="100%"
        h="auto"
        objectFit="contain"
      />

      <VStack spacing={2} p={4}>
        <Text fontSize="xl" fontWeight="bold" textAlign="center">
          {pokemon.name}
        </Text>
        <Text fontSize="md" color={useColorModeValue("gray.600", "gray.300")}>
          {pokemon.rarity}
        </Text>
      </VStack>

      <Modal isOpen={isOpen} onClose={handleCancel}>
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>Update Pokecard</ModalHeader>
          <ModalCloseButton onClick={handleCancel} />
          <ModalBody>
            <VStack spacing={4}>
              <Input
                placeholder="Pokemon name"
                value={updatedPokemon.name}
                onChange={(e) =>
                  setUpdatedPokemon({ ...updatedPokemon, name: e.target.value })
                }
              />
              <Input
                placeholder="Rarity"
                value={updatedPokemon.rarity}
                onChange={(e) =>
                  setUpdatedPokemon({ ...updatedPokemon, rarity: e.target.value })
                }
              />
              <Input
                placeholder="Image URL"
                value={updatedPokemon.image}
                onChange={(e) =>
                  setUpdatedPokemon({ ...updatedPokemon, image: e.target.value })
                }
              />
            </VStack>
          </ModalBody>
          <ModalFooter>
            <Button colorScheme="blue" mr={3} onClick={handleUpdatePokemon}>
              Update
            </Button>
            <Button variant="ghost" onClick={handleCancel}>
              Cancel
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </Box>
  );
};

export default PokeCard;
