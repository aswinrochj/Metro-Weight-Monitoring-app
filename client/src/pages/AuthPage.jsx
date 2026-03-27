// src/pages/AuthPage.jsx
import React from 'react';
import { Center, Heading, Text, VStack } from '@chakra-ui/react';
import { motion } from 'framer-motion';
import AuthForm from '../components/AuthForm';

const MotionHeading = motion(Heading);
const MotionText = motion(Text);

const AuthPage = () => {
  return (
    <Center minH="100vh" flexDir="column" p={4} bgImage="radial-gradient(circle at 50% -20%, rgba(99, 179, 237, 0.15), rgba(0,0,0,0) 60%)">
      <VStack spacing={6} mb={8}>
        <MotionHeading 
          initial={{ opacity: 0, y: -20 }} 
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          size="2xl"
          bgGradient="linear(to-r, cyan.400, purple.500)"
          bgClip="text"
          textAlign="center"
          letterSpacing="tight"
        >
          Metro Weight Monitoring
        </MotionHeading>
        <MotionText
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          color="gray.400"
          fontSize="lg"
          letterSpacing="wide"
        >
          Secure Access Portal
        </MotionText>
      </VStack>
      <AuthForm />
    </Center>
  );
};

export default AuthPage;
