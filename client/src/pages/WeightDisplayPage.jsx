import React, { useEffect, useState } from 'react';
import {
  Box,
  Heading,
  VStack,
  Text,
  Center,
  Progress,
  HStack,
  Button,
} from '@chakra-ui/react';
import { useSearchParams, useNavigate } from 'react-router-dom';

const generateRandomLoad = () => {
  return Array.from({ length: 4 }, () => Math.floor(Math.random() * 50) + 50);
};

const WeightDisplayPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const line = searchParams.get('line');
  const current = searchParams.get('current');
  const destination = searchParams.get('destination');
  const time = searchParams.get('time');

  const [loadData, setLoadData] = useState([]);

  useEffect(() => {
    const load = generateRandomLoad();
    setLoadData(load);
  }, []);

  if (!line || !current || !destination || !time) {
    return (
      <Center minH="100vh">
        <Box p={6} bg="red.100" borderRadius="md">
          <Text color="red.700">Missing trip information. Please go back and complete your selections.</Text>
        </Box>
      </Center>
    );
  }

  return (
    <Center minH="100vh" bg="gray.50">
      <Box p={6} boxShadow="lg" borderRadius="lg" bg="white" w={['90%', 'md']}>
        <VStack spacing={4}>
          <Heading size="md">Metro Load Overview</Heading>
          <Text>
            Line: <strong>{line?.toUpperCase()}</strong>
          </Text>
          <Text>
            From <strong>{current}</strong> to <strong>{destination}</strong>
          </Text>
          <Text>Departure Time: {time}</Text>

          <Box w="100%" mt={4}>
            <Text fontWeight="bold" mb={2}>
              Compartment Load (in %):
            </Text>
            <VStack spacing={4}>
              {loadData.map((load, index) => (
                <Box
                  key={index}
                  p={4}
                  bg="gray.100"
                  w="100%"
                  borderRadius="md"
                  boxShadow="sm"
                >
                  <HStack justify="space-between" mb={2}>
                    <Text>Compartment {index + 1}</Text>
                    <Text>{load}%</Text>
                  </HStack>
                  <Progress
                    value={load}
                    colorScheme={load < 70 ? 'green' : load < 90 ? 'orange' : 'red'}
                    size="sm"
                    borderRadius="sm"
                  />
                </Box>
              ))}
            </VStack>

            <Button mt={6} colorScheme="blue" onClick={() => navigate('/')}>
              Start Over
            </Button>
          </Box>
        </VStack>
      </Box>
    </Center>
  );
};

export default WeightDisplayPage;

