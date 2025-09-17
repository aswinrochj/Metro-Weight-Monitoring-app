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
  const line = searchParams.get('line')?.toLowerCase() || 'blue'; // fallback to blue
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

  // 🔴 Handle invalid line (e.g. /substations?line=orange)
  if (!stations) {
    return (
      <Center minH="100vh">
        <Box p={6} bg="red.100" borderRadius="md" boxShadow="lg">
          <Text color="red.700" fontWeight="bold">
            Invalid line: "{line}". Please return to the home page and select a valid metro line.
          </Text>
        </Box>
      </Center>
    );
  }

  return (
    <Center minH="100vh">
      <Box p={6} boxShadow="lg" borderRadius="lg" bg="white" w="md">
        <VStack spacing={4}>
          <Heading size="md">Select Stations ({line.toUpperCase()} Line)</Heading>

          <Box w="100%">
            <Text mb={1}>Current Station</Text>
            <Select
              placeholder="Select Current Station"
              value={currentStation}
              onChange={(e) => setCurrentStation(e.target.value)}
            >
              {stations.map((station) => (
                <option key={station} value={station}>
                  {station}
                </option>
              ))}
            </Select>
          </Box>

          <Box w="100%">
            <Text mb={1}>Destination Station</Text>
            <Select
              placeholder="Select Destination Station"
              value={destinationStation}
              onChange={(e) => setDestinationStation(e.target.value)}
            >
              {stations.map((station) => (
                <option key={station} value={station}>
                  {station}
                </option>
              ))}
            </Select>
          </Box>

          <Button colorScheme="blue" onClick={handleSubmit}>
            Confirm and Continue
          </Button>
        </VStack>
      </Box>
    </Center>
  );
};

export default SubstationPage;
