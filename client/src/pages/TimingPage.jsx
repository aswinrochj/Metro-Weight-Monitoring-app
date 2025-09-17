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

  // Handle missing query params
  if (!line || !current || !destination) {
    return (
      <Center minH="100vh">
        <Box p={6} bg="red.100" borderRadius="md">
          <Text color="red.700">Missing travel information. Please go back and select stations.</Text>
        </Box>
      </Center>
    );
  }

  return (
    <Center minH="100vh">
      <Box p={6} bg="white" borderRadius="lg" boxShadow="lg" w="md">
        <VStack spacing={4}>
          <Heading size="md">Select Departure Time</Heading>

          <Text>
            <strong>Line:</strong> {line.toUpperCase()}
          </Text>
          <Text>
            <strong>From:</strong> {current} <strong>To:</strong> {destination}
          </Text>

          <Select
            placeholder="Select Time"
            value={selectedTime}
            onChange={(e) => setSelectedTime(e.target.value)}
          >
            {availableTimes.map((time) => (
              <option key={time} value={time}>
                {time}
              </option>
            ))}
          </Select>

          <Button colorScheme="blue" onClick={handleProceed}>
            View Load
          </Button>
        </VStack>
      </Box>
    </Center>
  );
};

export default TimingPage;
