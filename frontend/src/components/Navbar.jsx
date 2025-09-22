import { Link } from "react-router-dom"
import { Button, Container, Flex, HStack,  Text, Icon } from "@chakra-ui/react"
import { useColorMode } from "@chakra-ui/react"
import { IoMoon } from "react-icons/io5";
import { LuSun } from "react-icons/lu";
import { CgAddR } from "react-icons/cg";

const NavBar = () => {

    const { colorMode, toggleColorMode } = useColorMode()

    return (
        <Container maxW="1440px" px={4}>
            <Flex
                h={16}
                alignItems="center"
                justifyContent="space-between"
                flexDir={{ base: "column", sm: "row" }}
            >
                <Text
                    fontSize={{ base: "22px", sm: "28px" }}
                    fontWeight="bold"
                    textTransform="uppercase"
                    textAlign="center"
                    bgGradient="linear(to-r, #ff1c1c, #ffcb05)"
                    bgClip="text"
                >
                    <Link to="/">Pokecard Collection</Link>
                </Text>
                <HStack spacing={2} alignItems="center">
                    <Button as={Link} to="/create">
                        <Icon as={CgAddR} boxSize={6} />
                    </Button>
                    <Button onClick={toggleColorMode}>
                        {colorMode === "light" ? <Icon as={IoMoon} boxSize={6} /> : <Icon as={LuSun} boxSize={6} />}
                    </Button>
                </HStack>
            </Flex>
        </Container>
    )
}

export default NavBar