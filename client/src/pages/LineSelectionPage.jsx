// src/pages/LineSelectionPage.jsx
import React from 'react';
import {
  Box,
  Button,
  Heading,
  VStack,
  Text,
  Center,
} from '@chakra-ui/react';
import { useNavigate } from 'react-router-dom';

const LineSelectionPage = () => {
  const navigate = useNavigate();

  const handleLineSelect = (line) => {
    navigate(`/substations?line=${line}`); // ✅ go to substations next
  };

  return (
    <Center minH="100vh">
      <Box p={6} boxShadow="lg" borderRadius="lg" bg="white" w="md">
        <VStack spacing={4}>
          <Heading size="md">Select Metro Line</Heading>
          <Text>Select a line to continue:</Text>
          <Button colorScheme="blue" onClick={() => handleLineSelect('blue')}>
            Blue Line
          </Button>
          <Button colorScheme="green" onClick={() => handleLineSelect('green')}>
            Green Line
          </Button>
        </VStack>
      </Box>
    </Center>
  );
};

export default LineSelectionPage;
