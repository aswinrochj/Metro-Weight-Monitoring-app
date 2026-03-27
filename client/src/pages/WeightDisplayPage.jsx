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
  Icon,
} from '@chakra-ui/react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const MotionBox = motion(Box);
const MotionHStack = motion(HStack);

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
      <Center minH="100vh" p={4}>
        <Box p={6} bg="red.900" borderRadius="xl" border="1px solid" borderColor="red.500">
          <Text color="red.100">Missing trip information. Please go back and complete your selections.</Text>
        </Box>
      </Center>
    );
  }

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const item = {
    hidden: { opacity: 0, x: -20 },
    show: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 300 } }
  };

  return (
    <Center minH="100vh" p={4} bgImage="radial-gradient(ellipse at bottom, rgba(72, 187, 120, 0.15), rgba(0,0,0,0) 60%)">
      <MotionBox 
        p={8} 
        boxShadow="rgba(0, 0, 0, 0.5) 0px 30px 60px -12px" 
        borderRadius="2xl" 
        bg="whiteAlpha.100" 
        backdropFilter="blur(16px)"
        border="1px solid"
        borderColor="whiteAlpha.200"
        w={['100%', 'lg']}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <VStack spacing={6} align="stretch">
          <Heading size="lg" textAlign="center" bgGradient="linear(to-r, green.300, blue.400)" bgClip="text">
            Metro Load Overview
          </Heading>
          
          <Box bg="whiteAlpha.50" p={4} borderRadius="xl" border="1px solid" borderColor="whiteAlpha.100">
            <Text fontSize="sm" color="gray.300">
              Line: <strong><Text as="span" color="white">{line?.toUpperCase()}</Text></strong>
            </Text>
            <Text fontSize="sm" color="gray.300" mt={1}>
              From <strong><Text as="span" color="white">{current}</Text></strong> to <strong><Text as="span" color="white">{destination}</Text></strong>
            </Text>
            <Text fontSize="sm" color="gray.300" mt={1}>
              Departure Time: <strong><Text as="span" color="white">{time}</Text></strong>
            </Text>
          </Box>

          <Box w="100%" mt={2}>
            <Text fontWeight="semibold" mb={4} color="gray.200" fontSize="md">
              Compartment Load Capacity:
            </Text>
            <VStack 
              spacing={4} 
              align="stretch" 
              as={motion.div} 
              variants={container} 
              initial="hidden" 
              animate="show"
            >
              {loadData.map((load, index) => (
                <MotionHStack
                  variants={item}
                  key={index}
                  p={4}
                  bg="whiteAlpha.100"
                  borderRadius="xl"
                  border="1px solid"
                  borderColor="whiteAlpha.200"
                  justify="space-between"
                  position="relative"
                  overflow="hidden"
                >
                  <Box position="absolute" bottom={0} left={0} w="full" h="4px" bg="whiteAlpha.100">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${load}%` }}
                      transition={{ duration: 1, delay: index * 0.15 + 0.5 }}
                      style={{ 
                        height: '100%', 
                        background: load < 70 ? 'var(--chakra-colors-green-400)' : load < 90 ? 'var(--chakra-colors-orange-400)' : 'var(--chakra-colors-red-500)' 
                      }} 
                    />
                  </Box>
                  <VStack align="start" spacing={0}>
                    <Text fontWeight="medium" color="gray.100">Compartment {index + 1}</Text>
                    <Text fontSize="xs" color="gray.400">Current Occupancy</Text>
                  </VStack>
                  <VStack align="end" spacing={0}>
                    <Text fontSize="lg" fontWeight="bold" color={load < 70 ? 'green.300' : load < 90 ? 'orange.300' : 'red.400'}>
                      {load}%
                    </Text>
                    <Text fontSize="xs" color="gray.400">
                      {load < 70 ? "Safe" : load < 90 ? "Crowded" : "Full"}
                    </Text>
                  </VStack>
                </MotionHStack>
              ))}
            </VStack>

            <Button 
              mt={8} 
              w="full"
              colorScheme="blue" 
              size="lg"
              variant="glass"
              onClick={() => navigate('/')}
            >
              Start Over
            </Button>
          </Box>
        </VStack>
      </MotionBox>
    </Center>
  );
};

export default WeightDisplayPage;
