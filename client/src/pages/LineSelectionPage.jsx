// src/pages/LineSelectionPage.jsx
import React from 'react';
import { Box, Button, Heading, VStack, Text, Center, HStack } from '@chakra-ui/react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const MotionBox = motion(Box);

const LineSelectionPage = () => {
  const navigate = useNavigate();

  const handleLineSelect = (line) => {
    navigate(`/substations?line=${line}`);
  };

  return (
    <Center minH="100vh" p={4} bgImage="radial-gradient(circle at 100% 100%, rgba(128, 90, 213, 0.15), rgba(0,0,0,0) 50%)">
      <MotionBox 
        p={8} 
        boxShadow="rgba(0, 0, 0, 0.5) 0px 25px 50px -12px" 
        borderRadius="2xl" 
        bg="whiteAlpha.100" 
        backdropFilter="blur(16px)"
        border="1px solid"
        borderColor="whiteAlpha.200"
        w={["100%", "md"]}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <VStack spacing={6}>
          <Heading size="lg" bgGradient="linear(to-r, cyan.300, blue.500)" bgClip="text">
            Select Metro Line
          </Heading>
          <Text color="gray.400" textAlign="center" fontSize="sm">
            Choose a metro line to view and select your boarding and destination stations for load monitoring.
          </Text>
          <HStack spacing={4} w="full" pt={4}>
            <Button 
              flex={1}
              colorScheme="blue" 
              size="lg"
              variant="solid" 
              onClick={() => handleLineSelect('blue')}
              boxShadow="0 4px 14px 0 rgba(49, 130, 206, 0.39)"
            >
              Blue Line
            </Button>
            <Button 
              flex={1}
              colorScheme="teal" 
              size="lg"
              variant="solid" 
              onClick={() => handleLineSelect('green')}
              boxShadow="0 4px 14px 0 rgba(49, 151, 149, 0.39)"
            >
              Green Line
            </Button>
          </HStack>
        </VStack>
      </MotionBox>
    </Center>
  );
};

export default LineSelectionPage;
