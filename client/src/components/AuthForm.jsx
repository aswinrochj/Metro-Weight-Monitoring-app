import React, { useState } from 'react';
import {
  Box, Button, Input, FormControl, FormLabel, VStack, Text, useToast, InputGroup, InputLeftElement
} from '@chakra-ui/react';
import { Formik, Form, Field } from 'formik';
import * as Yup from 'yup';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const MotionBox = motion(Box);

const AuthForm = () => {
  const [isLogin, setIsLogin] = useState(true);
  const toast = useToast();
  const navigate = useNavigate();

  const initialValues = {
    username: '',
    email: '',
    password: '',
  };

  const validationSchema = Yup.object().shape({
    username: Yup.string()
      .when('isLogin', {
        is: false,
        then: Yup.string().min(3, 'Too short').required('Username is required'),
      }),
    email: Yup.string().email('Invalid email').required('Required'),
    password: Yup.string().min(4, 'Too short').required('Required'),
  });

  const handleSubmit = async (values, actions) => {
    try {
      const url = isLogin
        ? 'http://localhost:5000/api/auth/login'
        : 'http://localhost:5000/api/auth/signup';
      const payload = isLogin
        ? { email: values.email, password: values.password }
        : values;

      const res = await axios.post(url, payload);

      toast({
        title: `${isLogin ? 'Login' : 'Signup'} successful`,
        status: 'success',
        duration: 3000,
        isClosable: true,
      });

      navigate('/lines');
    } catch (err) {
      toast({
        title: 'Authentication failed',
        description: err.response?.data?.message || 'Something went wrong',
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
    }
    actions.setSubmitting(false);
  };

  return (
    <MotionBox 
      w={["100%", "sm"]} 
      p={8} 
      boxShadow="rgba(0, 0, 0, 0.4) 0px 30px 60px -12px" 
      borderRadius="2xl" 
      bg="whiteAlpha.100"
      backdropFilter="blur(16px)"
      border="1px solid"
      borderColor="whiteAlpha.200"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
        enableReinitialize
      >
        {({ isSubmitting, errors, touched }) => (
          <Form>
            <VStack spacing={5}>
              {!isLogin && (
                <FormControl isInvalid={errors.username && touched.username}>
                  <FormLabel color="gray.300" fontSize="sm">Username</FormLabel>
                  <Field as={Input} name="username" variant="glass" placeholder="johndoe" />
                  {errors.username && touched.username && (
                    <Text color="red.300" fontSize="xs" mt={1}>{errors.username}</Text>
                  )}
                </FormControl>
              )}

              <FormControl isInvalid={errors.email && touched.email}>
                <FormLabel color="gray.300" fontSize="sm">Email Address</FormLabel>
                <Field as={Input} name="email" type="email" variant="glass" placeholder="john@example.com" />
                {errors.email && touched.email && <Text color="red.300" fontSize="xs" mt={1}>{errors.email}</Text>}
              </FormControl>

              <FormControl isInvalid={errors.password && touched.password}>
                <FormLabel color="gray.300" fontSize="sm">Password</FormLabel>
                <Field as={Input} name="password" type="password" variant="glass" placeholder="••••••••" />
                {errors.password && touched.password && <Text color="red.300" fontSize="xs" mt={1}>{errors.password}</Text>}
              </FormControl>

              <Button 
                type="submit" 
                colorScheme="cyan" 
                w="full" 
                size="lg" 
                mt={2}
                isLoading={isSubmitting}
                loadingText={isLogin ? "Logging in..." : "Signing up..."}
              >
                {isLogin ? 'Login' : 'Signup'}
              </Button>

              <Button
                variant="link"
                onClick={() => setIsLogin(!isLogin)}
                color="blue.300"
                fontSize="sm"
                _hover={{ color: "blue.200", textDecoration: "none" }}
              >
                {isLogin ? 'New user? Create an account' : 'Already have an account? Login here'}
              </Button>
            </VStack>
          </Form>
        )}
      </Formik>
    </MotionBox>
  );
};

export default AuthForm;
