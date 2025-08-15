import React, { useState } from 'react';
import {
  Box,
  Button,
  FormControl,
  FormLabel,
  Input,
  VStack,
  Heading,
  Text,
  useToast,
  Container,
  Link as ChakraLink,
  Flex,
  Image,
  InputGroup,
  InputRightElement,
  IconButton,
} from '@chakra-ui/react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { signInWithEmailAndPassword, signInWithPopup } from 'firebase/auth';
import { auth, googleProvider, githubProvider, createUserDocument } from '../../firebase';
import { FaEye, FaEyeSlash, FaGoogle, FaGithub } from 'react-icons/fa';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();
  const toast = useToast();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const userCredential = await signInWithEmailAndPassword(auth, formData.email, formData.password);
      await createUserDocument(userCredential.user);
      toast({
        title: 'Login successful',
        status: 'success',
        duration: 3000,
        isClosable: true,
      });
      navigate('/');
    } catch (error) {
      toast({
        title: 'Login failed',
        description: error.message,
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      await createUserDocument(result.user);
      toast({
        title: 'Google login successful',
        status: 'success',
        duration: 3000,
        isClosable: true,
      });
      navigate('/');
    } catch (error) {
      toast({
        title: 'Google login failed',
        description: error.message,
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
    }
  };

  const handleGithubSignIn = async () => {
    try {
      const result = await signInWithPopup(auth, githubProvider);
      await createUserDocument(result.user);
      toast({
        title: 'GitHub login successful',
        status: 'success',
        duration: 3000,
        isClosable: true,
      });
      navigate('/');
    } catch (error) {
      toast({
        title: 'GitHub login failed',
        description: error.message,
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
    }
  };

  return (
    <Box 
      minH="100vh" 
      bgGradient="linear(to-br, #f7f7f7, #ffffff)"
      py={20}
      position="relative"
      overflow="hidden"
    >
      {/* Decorative elements */}
      <Box
        position="absolute"
        top="-10%"
        right="-10%"
        width="500px"
        height="500px"
        borderRadius="full"
        bg="rgba(29, 191, 115, 0.1)"
        filter="blur(60px)"
        zIndex={0}
      />
      <Box
        position="absolute"
        bottom="-10%"
        left="-10%"
        width="500px"
        height="500px"
        borderRadius="full"
        bg="rgba(59, 130, 246, 0.1)"
        filter="blur(60px)"
        zIndex={0}
      />

      <Container maxW="container.xl" position="relative" zIndex={1}>
        <Flex
          direction={{ base: 'column', lg: 'row' }}
          align="center"
          justify="center"
          gap={12}
        >
          {/* Left side - Branding */}
          <Box
            flex={1}
            textAlign={{ base: 'center', lg: 'left' }}
            mb={{ base: 8, lg: 0 }}
          >
            <Heading
              size="2xl"
              mb={6}
              bgGradient="linear(to-r, #1dbf73, #3B82F6)"
              bgClip="text"
              fontWeight="extrabold"
            >
              Welcome to Freelance Platform
            </Heading>
            <Text fontSize="xl" color="gray.600" mb={8}>
              Connect with top talent and grow your business with our AI-powered freelance marketplace.
            </Text>
            <Image
              src="/images/freelance-illustration.svg"
              alt="Freelance Illustration"
              maxW="500px"
              mx={{ base: 'auto', lg: 0 }}
              mb={8}
            />
          </Box>

          {/* Right side - Login Form */}
          <Box
            flex={1}
            maxW="450px"
            w="full"
          >
            <Box
              p={8}
              borderWidth={1}
              borderRadius="2xl"
              boxShadow="0 4px 32px rgba(0, 0, 0, 0.1)"
              bg="white"
              _hover={{
                boxShadow: "0 8px 48px rgba(0, 0, 0, 0.12)",
                transform: "translateY(-2px)",
              }}
              transition="all 0.3s ease"
            >
              <VStack spacing={6} align="stretch">
                <Heading 
                  textAlign="center" 
                  mb={6}
                  color="#1dbf73"
                  fontSize="3xl"
                >
                  Welcome Back
                </Heading>
                <form onSubmit={handleSubmit}>
                  <VStack spacing={5}>
                    <FormControl isRequired>
                      <FormLabel fontWeight="medium" color="gray.700">Email</FormLabel>
                      <Input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Enter your email"
                        size="lg"
                        bg="white"
                        borderColor="gray.200"
                        _hover={{ borderColor: "gray.300" }}
                        _focus={{ borderColor: "#1dbf73", boxShadow: "0 0 0 1px #1dbf73" }}
                      />
                    </FormControl>

                    <FormControl isRequired>
                      <FormLabel fontWeight="medium" color="gray.700">Password</FormLabel>
                      <InputGroup size="lg">
                        <Input
                          type={showPassword ? "text" : "password"}
                          name="password"
                          value={formData.password}
                          onChange={handleChange}
                          placeholder="Enter your password"
                          bg="white"
                          borderColor="gray.200"
                          _hover={{ borderColor: "gray.300" }}
                          _focus={{ borderColor: "#1dbf73", boxShadow: "0 0 0 1px #1dbf73" }}
                        />
                        <InputRightElement>
                          <IconButton
                            variant="ghost"
                            aria-label={showPassword ? "Hide password" : "Show password"}
                            icon={showPassword ? <FaEyeSlash /> : <FaEye />}
                            onClick={() => setShowPassword(!showPassword)}
                          />
                        </InputRightElement>
                      </InputGroup>
                    </FormControl>

                    <Button
                      type="submit"
                      colorScheme="green"
                      width="full"
                      size="lg"
                      mt={4}
                      bg="#1dbf73"
                      _hover={{
                        bg: "#19a866",
                        transform: "translateY(-1px)",
                        boxShadow: "0 4px 12px rgba(29, 191, 115, 0.2)",
                      }}
                      _active={{
                        transform: "translateY(0)",
                      }}
                    >
                      Sign In
                    </Button>
                  </VStack>
                </form>

                <Flex align="center" my={4}>
                  <Box flex={1} borderBottom="1px" borderColor="gray.200" />
                  <Text px={4} color="gray.500">or continue with</Text>
                  <Box flex={1} borderBottom="1px" borderColor="gray.200" />
                </Flex>

                <Flex gap={4}>
                  <Button
                    flex={1}
                    variant="outline"
                    leftIcon={<FaGoogle />}
                    size="lg"
                    onClick={handleGoogleSignIn}
                    _hover={{
                      bg: "gray.50",
                      borderColor: "gray.300",
                    }}
                  >
                    Google
                  </Button>
                  <Button
                    flex={1}
                    variant="outline"
                    leftIcon={<FaGithub />}
                    size="lg"
                    onClick={handleGithubSignIn}
                    _hover={{
                      bg: "gray.50",
                      borderColor: "gray.300",
                    }}
                  >
                    GitHub
                  </Button>
                </Flex>

                <Text textAlign="center" mt={4} color="gray.600">
                  Don't have an account?{' '}
                  <ChakraLink 
                    as={RouterLink} 
                    to="/register" 
                    color="#1dbf73"
                    fontWeight="medium"
                    _hover={{ textDecoration: "underline" }}
                  >
                    Sign Up
                  </ChakraLink>
                </Text>
              </VStack>
            </Box>
          </Box>
        </Flex>
      </Container>
    </Box>
  );
};

export default Login; 