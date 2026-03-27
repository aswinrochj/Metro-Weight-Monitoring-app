import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Center,
  Heading,
  Text,
  VStack,
  HStack,
  Button,
  SimpleGrid,
  useToast,
  Badge,
} from '@chakra-ui/react';
import { motion } from 'framer-motion';

const MotionBox = motion(Box);

const MetroPage = () => {
  const [line, setLine] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [weights, setWeights] = useState([]);
  const [times] = useState(['10:00', '10:15', '10:30']);
  const navigate = useNavigate();
  const toast = useToast();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) navigate('/');
  }, [navigate]);

  const fetchWeights = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get(`http://localhost:5000/api/metro/${line}/${selectedTime}/weights`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      setWeights(res.data.weights);
    } catch (err) {
      toast({
        title: 'Data Load Failed',
        description: err.response?.data?.message || 'Error fetching weights',
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/');
  };

  return (
    <Center minH="100vh" p={4} bgImage="radial-gradient(circle at top left, rgba(66, 153, 225, 0.15), rgba(0,0,0,0) 60%)">
      <MotionBox 
        p={8} 
        bg="whiteAlpha.100" 
        borderRadius="2xl" 
        boxShadow="rgba(0, 0, 0, 0.4) 0px 30px 60px -12px" 
        backdropFilter="blur(16px)"
        border="1px solid"
        borderColor="whiteAlpha.200"
        w={['100%', '3xl']}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <HStack justify="space-between" mb={8}>
          <Heading size="lg" bgGradient="linear(to-r, blue.300, cyan.300)" bgClip="text">
            Legacy Metro Load Utility
          </Heading>
          <Button onClick={handleLogout} variant="outline" colorScheme="red" size="sm" borderRadius="md">
            Logout
          </Button>
        </HStack>
        
        <VStack spacing={8} align="stretch">
          <Box>
            <Text fontWeight="semibold" color="gray.200" mb={3}>Select Reference Line:</Text>
            <HStack spacing={4}>
              <Button
                flex={1}
                colorScheme={line === 'Blue' ? 'blue' : 'gray'}
                variant={line === 'Blue' ? 'solid' : 'glass'}
                onClick={() => {
                  setLine('Blue');
                  setSelectedTime('');
                  setWeights([]);
                }}
              >
                Blue Line
              </Button>
              <Button
                flex={1}
                colorScheme={line === 'Green' ? 'teal' : 'gray'}
                variant={line === 'Green' ? 'solid' : 'glass'}
                onClick={() => {
                  setLine('Green');
                  setSelectedTime('');
                  setWeights([]);
                }}
              >
                Green Line
              </Button>
            </HStack>
          </Box>

          {line && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <Text fontWeight="semibold" color="gray.200" mb={3}>Available Extraction Times:</Text>
              <HStack spacing={4} wrap="wrap">
                {times.map(t => (
                  <Button
                    key={t}
                    colorScheme={selectedTime === t ? 'orange' : 'gray'}
                    variant={selectedTime === t ? 'solid' : 'glass'}
                    onClick={() => setSelectedTime(t)}
                    mb={2}
                  >
                    {t}
                  </Button>
                ))}
              </HStack>
            </motion.div>
          )}

          {selectedTime && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <VStack align="stretch" spacing={4} bg="whiteAlpha.50" p={5} borderRadius="xl" border="1px solid" borderColor="whiteAlpha.200">
                <HStack justify="space-between">
                  <Text color="gray.300">Target configuration for: <Badge colorScheme="purple">{selectedTime}</Badge></Text>
                  <Button colorScheme="cyan" onClick={fetchWeights} size="sm">
                    Fetch Database Weights
                  </Button>
                </HStack>
                {weights.length > 0 && (
                  <SimpleGrid columns={[2, 4]} spacing={4} mt={4}>
                    {weights.map((w, i) => (
                      <Box key={i} p={4} bg="blackAlpha.400" borderRadius="lg" border="1px solid" borderColor="whiteAlpha.100" textAlign="center">
                        <Text fontSize="sm" color="gray.400" mb={1}>Comp {i + 1}</Text>
                        <Text fontSize="xl" fontWeight="bold" color="blue.200">{w}</Text>
                        <Text fontSize="xs" color="gray.500">Tons</Text>
                      </Box>
                    ))}
                  </SimpleGrid>
                )}
              </VStack>
            </motion.div>
          )}
        </VStack>
      </MotionBox>
    </Center>
  );
};

export default MetroPage;
