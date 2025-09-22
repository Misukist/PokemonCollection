import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { Box, useColorModeValue } from '@chakra-ui/react';
import { Route, Routes } from 'react-router-dom';
import HomePage from './pages/Homepage.jsx';
import CreatePage from './pages/Createpage.jsx';
import  NavBar from './components/Navbar'
import ModalTest from './components/tests/ModalTest.jsx';

const App = () => {
  return (
    <Box minH="100vh" bg={useColorModeValue("gray.100", "gray.900")}>
      <NavBar /> 
      <Routes>
        <Route>
          <Route path="/" element={<HomePage /> } />
          <Route path="/create" element={<CreatePage /> } />
          <Route path="/modal-test" element={<ModalTest />} />
        </Route>
      </Routes>
    </Box>
  );
}

export default App
