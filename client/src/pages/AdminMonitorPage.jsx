import React, { useEffect, useState } from 'react';
import {
  Box,
  Center,
  Heading,
  Text,
  VStack,
  HStack,
  Progress,
  Select,
} from '@chakra-ui/react';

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
    <Center minH="100vh" bg="gray.50" p={4}>
      <Box bg="white" p={6} borderRadius="lg" boxShadow="lg" w={['100%', 'md']}>
        <VStack spacing={4} align="stretch">
          <Heading size="md">Live Metro Load Monitoring</Heading>

          <HStack justify="space-between">
            <Text fontWeight="bold">Line:</Text>
            <Select
              value={line}
              onChange={(e) => setLine(e.target.value)}
              w="50%"
            >
              <option value="blue">Blue</option>
              <option value="green">Green</option>
            </Select>
          </HStack>

          <Text fontSize="sm" color="gray.500">
            Last Updated: {timestamp}
          </Text>

          <VStack spacing={4}>
            {loadData.map((load, index) => (
              <Box
                key={index}
                p={3}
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
                  colorScheme={
                    load < 70 ? 'green' : load < 90 ? 'orange' : 'red'
                  }
                  size="sm"
                  borderRadius="sm"
                />
              </Box>
            ))}
          </VStack>
        </VStack>
      </Box>
    </Center>
  );
};

export default AdminMonitorPage;
