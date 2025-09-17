import React from 'react';
import { Center, Heading } from '@chakra-ui/react';
import AuthForm from '../components/AuthForm';

const AuthPage = () => {
  return (
    <Center minH="100vh" flexDir="column">
      <Heading mb={6}>Metro Weight Monitoring</Heading>
      <AuthForm />
    </Center>
  );
};

export default AuthPage;
