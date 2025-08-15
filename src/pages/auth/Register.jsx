import React, { useState, useEffect } from 'react';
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
  Select,
  Radio,
  RadioGroup,
  Stack,
} from '@chakra-ui/react';
import { Link as RouterLink, useNavigate, useLocation } from 'react-router-dom';
import { createUserWithEmailAndPassword, updateProfile, signInWithPopup } from 'firebase/auth';
import { auth, db, googleProvider, githubProvider, createUserDocument } from '../../firebase';
import { FaEye, FaEyeSlash, FaGoogle, FaGithub } from 'react-icons/fa';
import { doc, setDoc } from 'firebase/firestore';

const Register = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    fullName: '',
    role: 'freelancer',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const toast = useToast();

  // Get role from URL query params
  useEffect(() => {
    const queryParams = new URLSearchParams(location.search);
    const roleParam = queryParams.get('role');
    
    if (roleParam && (roleParam === 'client' || roleParam === 'freelancer')) {
      setFormData(prev => ({ ...prev, role: roleParam }));
    }
  }, [location]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      toast({
        title: 'Passwords do not match',
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
      return;
    }
    try {
      // Create the user account
      const userCredential = await createUserWithEmailAndPassword(auth, formData.email, formData.password);
      const user = userCredential.user;
      
      // Update user profile with display name
      await updateProfile(user, {
        displayName: formData.fullName
      });
      
      // Create user document in Firestore
      await setDoc(doc(db, 'users', user.uid), {
        uid: user.uid,
        email: user.email,
        displayName: formData.fullName,
        photoURL: user.photoURL || null,
        role: formData.role,
        createdAt: new Date(),
        favoriteJobs: [],
        skills: [],
        bio: '',
      });
      
      toast({
        title: 'Registration successful',
        description: 'Your account has been created!',
        status: 'success',
        duration: 3000,
        isClosable: true,
      });
      
      // Redirect based on user role
      if (formData.role === 'freelancer') {
        navigate('/dashboard/freelancer');
      } else {
        navigate('/dashboard/client');
      }
    } catch (error) {
      toast({
        title: 'Registration failed',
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
              Join Our Freelance Community
            </Heading>
            <Text fontSize="xl" color="gray.600" mb={8}>
              Start your journey as a freelancer or find the perfect talent for your projects.
            </Text>
            <Image
              src="/images/freelance-illustration.svg"
              alt="Freelance Illustration"
              maxW="500px"
              mx={{ base: 'auto', lg: 0 }}
              mb={8}
            />
          </Box>

          {/* Right side - Registration Form */}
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
                  Create Account
                </Heading>
                <form onSubmit={handleSubmit}>
                  <VStack spacing={5}>
                    <FormControl isRequired>
                      <FormLabel fontWeight="medium" color="gray.700">Full Name</FormLabel>
                      <Input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="Enter your full name"
                        size="lg"
                        bg="white"
                        borderColor="gray.200"
                        _hover={{ borderColor: "gray.300" }}
                        _focus={{ borderColor: "#1dbf73", boxShadow: "0 0 0 1px #1dbf73" }}
                      />
                    </FormControl>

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
                          placeholder="Create a password"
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

                    <FormControl isRequired>
                      <FormLabel fontWeight="medium" color="gray.700">Confirm Password</FormLabel>
                      <InputGroup size="lg">
                        <Input
                          type={showConfirmPassword ? "text" : "password"}
                          name="confirmPassword"
                          value={formData.confirmPassword}
                          onChange={handleChange}
                          placeholder="Confirm your password"
                          bg="white"
                          borderColor="gray.200"
                          _hover={{ borderColor: "gray.300" }}
                          _focus={{ borderColor: "#1dbf73", boxShadow: "0 0 0 1px #1dbf73" }}
                        />
                        <InputRightElement>
                          <IconButton
                            variant="ghost"
                            aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                            icon={showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          />
                        </InputRightElement>
                      </InputGroup>
                    </FormControl>

                    <FormControl isRequired>
                      <FormLabel fontWeight="medium" color="gray.700">I want to</FormLabel>
                      <RadioGroup
                        name="role"
                        value={formData.role}
                        onChange={(value) => setFormData(prev => ({ ...prev, role: value }))}
                      >
                        <Stack direction="row" spacing={8}>
                          <Radio value="freelancer" colorScheme="green">Work as a Freelancer</Radio>
                          <Radio value="client" colorScheme="green">Hire for a Project</Radio>
                        </Stack>
                      </RadioGroup>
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
                      Create Account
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
                    onClick={async () => {
                      try {
                        const result = await signInWithPopup(auth, googleProvider);
                        await createUserDocument(result.user, { role: 'freelancer' });
                        toast({
                          title: 'Google sign up successful',
                          status: 'success',
                          duration: 3000,
                          isClosable: true,
                        });
                        navigate('/');
                      } catch (error) {
                        toast({
                          title: 'Google sign up failed',
                          description: error.message,
                          status: 'error',
                          duration: 3000,
                          isClosable: true,
                        });
                      }
                    }}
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
                    onClick={async () => {
                      try {
                        const result = await signInWithPopup(auth, githubProvider);
                        await createUserDocument(result.user, { role: 'freelancer' });
                        toast({
                          title: 'GitHub sign up successful',
                          status: 'success',
                          duration: 3000,
                          isClosable: true,
                        });
                        navigate('/');
                      } catch (error) {
                        toast({
                          title: 'GitHub sign up failed',
                          description: error.message,
                          status: 'error',
                          duration: 3000,
                          isClosable: true,
                        });
                      }
                    }}
                    _hover={{
                      bg: "gray.50",
                      borderColor: "gray.300",
                    }}
                  >
                    GitHub
                  </Button>
                </Flex>

                <Text textAlign="center" mt={4} color="gray.600">
                  Already have an account?{' '}
                  <ChakraLink 
                    as={RouterLink} 
                    to="/login" 
                    color="#1dbf73"
                    fontWeight="medium"
                    _hover={{ textDecoration: "underline" }}
                  >
                    Sign In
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

export default Register; 