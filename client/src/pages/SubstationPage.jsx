import React, { useState } from 'react';
import {
  Box,
  Button,
  Heading,
  VStack,
  Text,
  Center,
  Select,
} from '@chakra-ui/react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';

const MotionBox = motion(Box);

const stationData = {
  blue: [
    "Wimco Nagar Depot", "Wimco Nagar", "Thiruvottriyur", "Thiruvottriyur Theradi",
    "Kaladipet", "Tollgate", "New Washermenpet (T.H. Road)", "Mannadi (Washermenpet)",
    "High Court", "Chennai Central", "Government Estate", "LIC", "Thousand Lights",
    "AG-DMS (Anna Salai)", "Teynampet", "Nandanam", "Saidapet", "Little Mount",
    "Guindy", "Alandur", "St. Thomas Mount", "Meenambakkam", "Nanganallur Road",
    "Pazhavanthangal", "Chennai International Airport", "Airport Metro Terminal"
  ],
  green: [
    "Chennai Central", "Egmore", "Nehru Park", "Kilpauk Medical College",
    "Pachaiyappa’s College", "Shenoy Nagar", "Anna Nagar East", "Anna Nagar Tower",
    "Thirumangalam", "Koyambedu", "CMBT (Chennai Mofussil Bus Terminus)",
    "Arumbakkam", "Vadapalani", "Ashok Nagar", "Ekkatuthangal", "Alandur",
    "St. Thomas Mount"
  ]
};

const SubstationPage = () => {
  const [searchParams] = useSearchParams();
  const line = searchParams.get('line')?.toLowerCase() || 'blue';
  const stations = stationData[line];

  const [currentStation, setCurrentStation] = useState('');
  const [destinationStation, setDestinationStation] = useState('');
  const navigate = useNavigate();

  const handleSubmit = () => {
    if (!currentStation || !destinationStation || currentStation === destinationStation) {
      alert('Please select different current and destination stations.');
      return;
    }
    navigate(`/timing?line=${line}&current=${currentStation}&destination=${destinationStation}`);
  };

  if (!stations) {
    return (
      <Center minH="100vh" p={4}>
        <Box p={6} bg="red.900" borderRadius="xl" boxShadow="lg" border="1px solid" borderColor="red.500">
          <Text color="red.100" fontWeight="bold">
            Invalid line: "{line}". Please return to the home page and select a valid metro line.
          </Text>
        </Box>
      </Center>
    );
  }

  return (
    <Center minH="100vh" p={4} bgImage="radial-gradient(circle at 0% 0%, rgba(66, 153, 225, 0.1), rgba(0,0,0,0) 50%)">
      <MotionBox 
        p={8} 
        boxShadow="rgba(0, 0, 0, 0.4) 0px 30px 60px -12px" 
        borderRadius="2xl" 
        bg="whiteAlpha.100" 
        backdropFilter="blur(16px)"
        border="1px solid"
        borderColor="whiteAlpha.200"
        w={["100%", "md"]}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <VStack spacing={6} align="stretch">
          <Heading size="md" textAlign="center" bgGradient="linear(to-r, cyan.400, blue.500)" bgClip="text">
            Select Stations ({line.toUpperCase()} Line)
          </Heading>

          <Box w="100%">
            <Text mb={2} color="gray.300" fontSize="sm" fontWeight="medium">Current Station</Text>
            <Select
              placeholder="Select Current Station"
              value={currentStation}
              onChange={(e) => setCurrentStation(e.target.value)}
              variant="glass"
              size="lg"
            >
              {stations.map((station) => (
                <option key={station} value={station}>
                  {station}
                </option>
              ))}
            </Select>
          </Box>

          <Box w="100%">
            <Text mb={2} color="gray.300" fontSize="sm" fontWeight="medium">Destination Station</Text>
            <Select
              placeholder="Select Destination Station"
              value={destinationStation}
              onChange={(e) => setDestinationStation(e.target.value)}
              variant="glass"
              size="lg"
            >
              {stations.map((station) => (
                <option key={station} value={station}>
                  {station}
                </option>
              ))}
            </Select>
          </Box>

          <Button 
            colorScheme="blue" 
            size="lg" 
            mt={4} 
            onClick={handleSubmit}
            boxShadow="0 4px 14px 0 rgba(49, 130, 206, 0.39)"
          >
            Confirm and Continue
          </Button>
        </VStack>
      </MotionBox>
    </Center>
  );
};

export default SubstationPage;
