import React, { useEffect, useState } from 'react';
import {
  Box,
  Center,
  Heading,
  Text,
  VStack,
  HStack,
  Select,
  Icon,
} from '@chakra-ui/react';
import { motion, AnimatePresence } from 'framer-motion';

const MotionBox = motion(Box);
const MotionHStack = motion(HStack);

const generateRandomLoad = () => {
  return Array.from({ length: 4 }, () => Math.floor(Math.random() * 50) + 50);
};

const AdminMonitorPage = () => {
  const [line, setLine] = useState('blue');
  const [loadData, setLoadData] = useState([]);
  const [timestamp, setTimestamp] = useState('');

  const refreshData = () => {
    const load = generateRandomLoad();
    const now = new Date().toLocaleTimeString();
    setLoadData(load);
    setTimestamp(now);
  };

  useEffect(() => {
    refreshData();
    const interval = setInterval(refreshData, 5000); // Update every 5 sec
    return () => clearInterval(interval);
  }, []);

  return (
    <Center minH="100vh" p={4} bgImage="radial-gradient(circle at 50% 10%, rgba(237, 137, 54, 0.1), rgba(0,0,0,0) 70%)">
      <MotionBox 
        p={8} 
        bg="whiteAlpha.100" 
        borderRadius="2xl" 
        boxShadow="rgba(0, 0, 0, 0.5) 0px 30px 60px -12px" 
        backdropFilter="blur(16px)"
        border="1px solid"
        borderColor="whiteAlpha.200"
        w={['100%', 'lg']}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <VStack spacing={6} align="stretch">
          <Heading size="lg" textAlign="center" bgGradient="linear(to-r, orange.300, red.400)" bgClip="text">
            Live Monitoring Dashboard
          </Heading>

          <HStack justify="space-between" bg="whiteAlpha.50" p={4} borderRadius="xl" border="1px solid" borderColor="whiteAlpha.100">
            <Text fontWeight="semibold" color="gray.200">Active Metro Line:</Text>
            <Select
              value={line}
              onChange={(e) => setLine(e.target.value)}
              w="50%"
              variant="glass"
              size="sm"
            >
              <option value="blue">Blue Line</option>
              <option value="green">Green Line</option>
            </Select>
          </HStack>

          <HStack justify="flex-end">
            <Box w={2} h={2} bg="red.500" borderRadius="full" className="pulse-dot" />
            <Text fontSize="xs" color="gray.400" fontWeight="medium">
              Live updates • Last synced: {timestamp}
            </Text>
          </HStack>

          <VStack spacing={3} align="stretch" mt={2}>
            <AnimatePresence>
              {loadData.map((load, index) => (
                <MotionHStack
                  key={`${index}-${timestamp}`} // Force re-animation on refresh if needed, or omit for smooth transition
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  p={4}
                  bg="whiteAlpha.100"
                  borderRadius="xl"
                  border="1px solid"
                  borderColor="whiteAlpha.200"
                  justify="space-between"
                  position="relative"
                  overflow="hidden"
                >
                  <Box position="absolute" top={0} left={0} w="full" h="4px" bg="whiteAlpha.100">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${load}%` }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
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
                  <Text fontSize="lg" fontWeight="bold" color={load < 70 ? 'green.300' : load < 90 ? 'orange.300' : 'red.400'}>
                    {load}%
                  </Text>
                </MotionHStack>
              ))}
            </AnimatePresence>
          </VStack>
        </VStack>
      </MotionBox>
      <style>{`
        .pulse-dot {
          animation: pulse 1.5s infinite;
        }
        @keyframes pulse {
          0% { box-shadow: 0 0 0 0 rgba(229, 62, 62, 0.7); }
          70% { box-shadow: 0 0 0 6px rgba(229, 62, 62, 0); }
          100% { box-shadow: 0 0 0 0 rgba(229, 62, 62, 0); }
        }
      `}</style>
    </Center>
  );
};

export default AdminMonitorPage;
