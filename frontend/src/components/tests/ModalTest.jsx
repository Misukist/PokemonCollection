import React from "react";
import { createRoot } from "react-dom/client";
import {
  ChakraProvider,
  Button,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalCloseButton,
  ModalBody,
  ModalFooter,
  useDisclosure,
  Input,
  VStack
} from "@chakra-ui/react";

function TestModal() {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [inputValue, setInputValue] = React.useState("");

  return (
    <>
      <Button colorScheme="blue" onClick={onOpen}>
        Open Modal
      </Button>

      <Modal isOpen={isOpen} onClose={onClose} isCentered>
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>Test Modal</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <VStack spacing={4}>
              <Input
                placeholder="Type something"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
              />
            </VStack>
          </ModalBody>
          <ModalFooter>
            <Button colorScheme="blue" mr={3} onClick={() => alert(inputValue)}>
              Save
            </Button>
            <Button variant="ghost" onClick={onClose}>
              Cancel
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </>
  );
}

const root = createRoot(document.getElementById("root"));
root.render(
  <ChakraProvider>
    <TestModal />
  </ChakraProvider>
);


export default TestModal;
