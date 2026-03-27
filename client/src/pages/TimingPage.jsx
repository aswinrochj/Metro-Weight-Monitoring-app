import React, { useState } from 'react';
import {
  Box,
  Button,
  Center,
  Heading,
  Select,
  Text,
  VStack,
} from '@chakra-ui/react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';

const MotionBox = motion(Box);

const availableTimes = ['08:00 AM', '08:30 AM', '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '12:30 PM', '01:00 PM','02:00 PM', '03:00 PM', '04:00 PM', '05:30 PM', '06:00 PM','07:30 PM', '08:00 PM', '08:30 PM', '09:00 PM', '10:00 PM', '11:00 PM'];

const TimingPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const line = searchParams.get('line');
  const current = searchParams.get('current');
  const destination = searchParams.get('destination');

  const [selectedTime, setSelectedTime] = useState('');

  const handleProceed = () => {
    if (!selectedTime) {
      alert('Please select a departure time.');
      return;
    }

    navigate(
      `/weight?line=${line}&current=${current}&destination=${destination}&time=${encodeURIComponent(
        selectedTime
      )}`
    );
  };

  if (!line || !current || !destination) {
    return (
      <Center minH="100vh" p={4}>
        <Box p={6} bg="red.900" borderRadius="xl" border="1px solid" borderColor="red.500">
          <Text color="red.100">Missing travel information. Please go back and select stations.</Text>
        </Box>
      </Center>
    );
  }

  return (
    <Center minH="100vh" p={4} bgImage="radial-gradient(circle at 100% 0%, rgba(159, 122, 234, 0.15), rgba(0,0,0,0) 50%)">
      <MotionBox 
        p={8} 
        bg="whiteAlpha.100" 
        borderRadius="2xl" 
        boxShadow="rgba(0, 0, 0, 0.4) 0px 30px 60px -12px" 
        backdropFilter="blur(16px)"
        border="1px solid"
        borderColor="whiteAlpha.200"
        w={["100%", "md"]}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <VStack spacing={6} align="stretch">
          <Heading size="md" textAlign="center" bgGradient="linear(to-r, blue.400, purple.400)" bgClip="text">
            Select Departure Time
          </Heading>

          <Box bg="whiteAlpha.50" p={4} borderRadius="lg" border="1px solid" borderColor="whiteAlpha.100">
            <Text fontSize="sm" color="gray.300" mb={1}>
              <strong>Line:</strong> <Text as="span" color="blue.300">{line.toUpperCase()}</Text>
            </Text>
            <Text fontSize="sm" color="gray.300">
              <strong>From:</strong> {current} <br/> <strong>To:</strong> {destination}
            </Text>
          </Box>

          <Box w="100%">
            <Select
              placeholder="Select Time"
              value={selectedTime}
              onChange={(e) => setSelectedTime(e.target.value)}
              variant="glass"
              size="lg"
            >
              {availableTimes.map((time) => (
                <option key={time} value={time}>
                  {time}
                </option>
              ))}
            </Select>
          </Box>

          <Button 
            colorScheme="cyan" 
            size="lg" 
            onClick={handleProceed}
            boxShadow="0 4px 14px 0 rgba(0, 181, 216, 0.39)"
            mt={2}
          >
            View Load
          </Button>
        </VStack>
      </MotionBox>
    </Center>
  );
};

export default TimingPage;
