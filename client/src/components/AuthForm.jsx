import React, { useState } from 'react';
import {
  Box, Button, Input, FormControl, FormLabel, VStack, Text, useToast,
} from '@chakra-ui/react';
import { Formik, Form, Field } from 'formik';
import * as Yup from 'yup';
import axios from 'axios';
import { useNavigate } from 'react-router-dom'; // ✅ added

const AuthForm = () => {
  const [isLogin, setIsLogin] = useState(true);
  const toast = useToast();
  const navigate = useNavigate(); // ✅ added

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
  : 'http://localhost:5000/api/auth/signup';      const payload = isLogin
        ? { email: values.email, password: values.password }
        : values;

      const res = await axios.post(url, payload);

      toast({
        title: `${isLogin ? 'Login' : 'Signup'} successful`,
        status: 'success',
        duration: 3000,
        isClosable: true,
      });

      // ✅ Redirect to metro line selection page after login/signup
      navigate('/lines'); // or whatever route you use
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
    <Box w="sm" p={6} boxShadow="lg" borderRadius="lg" bg="white">
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
        enableReinitialize
      >
        {({ isSubmitting, errors, touched }) => (
          <Form>
            <VStack spacing={4}>
              {!isLogin && (
                <FormControl>
                  <FormLabel>Username</FormLabel>
                  <Field as={Input} name="username" />
                  {errors.username && touched.username && (
                    <Text color="red.500">{errors.username}</Text>
                  )}
                </FormControl>
              )}

              <FormControl>
                <FormLabel>Email</FormLabel>
                <Field as={Input} name="email" type="email" />
                {errors.email && touched.email && <Text color="red.500">{errors.email}</Text>}
              </FormControl>

              <FormControl>
                <FormLabel>Password</FormLabel>
                <Field as={Input} name="password" type="password" />
                {errors.password && touched.password && <Text color="red.500">{errors.password}</Text>}
              </FormControl>

              <Button type="submit" colorScheme="blue" w="full" isLoading={isSubmitting}>
                {isLogin ? 'Login' : 'Signup'}
              </Button>

              <Button
                variant="link"
                onClick={() => setIsLogin(!isLogin)}
                color="blue.500"
              >
                {isLogin ? 'New user? Signup' : 'Have an account? Login'}
              </Button>
            </VStack>
          </Form>
        )}
      </Formik>
    </Box>
  );
};

export default AuthForm;
