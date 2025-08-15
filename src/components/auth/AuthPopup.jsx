import React, { useEffect } from 'react';
import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalCloseButton,
  Button,
  VStack,
  Text,
  Flex,
  Box,
  Heading,
  Divider,
  useColorModeValue,
  Link as ChakraLink,
} from '@chakra-ui/react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { FaUserPlus, FaSignInAlt, FaBriefcase, FaLaptopCode } from 'react-icons/fa';

const AuthPopup = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const bgColor = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.700');
  
  const handleSignUpAsClient = () => {
    navigate('/register?role=client');
    onClose();
  };
  
  const handleSignUpAsFreelancer = () => {
    navigate('/register?role=freelancer');
    onClose();
  };
  
  const handleLogin = () => {
    navigate('/login');
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} isCentered size="md">
      <ModalOverlay 
        bg="blackAlpha.300"
        backdropFilter="blur(10px)"
      />
      <ModalContent 
        borderRadius="xl" 
        boxShadow="xl"
        border="1px solid"
        borderColor={borderColor}
        py={6}
      >
        <ModalHeader textAlign="center">
          <Box mb={4} display="flex" justifyContent="center">
            <Box 
              bg="green.50" 
              p={4} 
              borderRadius="full" 
              display="flex" 
              alignItems="center" 
              justifyContent="center"
            >
              <FaUserPlus color="#1dbf73" size="28px" />
            </Box>
          </Box>
          <Heading size="lg" fontWeight="bold" color="gray.800">Join Our Freelance Platform</Heading>
          <Text mt={2} color="gray.500" fontSize="md">
            Create an account to start your journey
          </Text>
        </ModalHeader>
        <ModalCloseButton size="lg" />
        <ModalBody px={8} pb={8}>
          <VStack spacing={4} align="stretch">
            <Button 
              leftIcon={<FaBriefcase />}
              colorScheme="blue"
              size="lg"
              borderRadius="md"
              fontWeight="bold"
              onClick={handleSignUpAsClient}
              _hover={{ transform: 'translateY(-2px)', boxShadow: 'md' }}
              transition="all 0.2s"
            >
              Sign Up as Client
            </Button>
            
            <Button
              leftIcon={<FaLaptopCode />}
              colorScheme="green"
              size="lg"
              borderRadius="md"
              fontWeight="bold"
              onClick={handleSignUpAsFreelancer}
              _hover={{ transform: 'translateY(-2px)', boxShadow: 'md' }}
              transition="all 0.2s"
            >
              Sign Up as Freelancer
            </Button>
            
            <Flex align="center" my={2}>
              <Divider flex="1" />
              <Text px={3} color="gray.500" fontSize="sm" fontWeight="medium">
                OR
              </Text>
              <Divider flex="1" />
            </Flex>
            
            <Button
              leftIcon={<FaSignInAlt />}
              variant="outline"
              colorScheme="gray"
              size="lg"
              borderRadius="md"
              onClick={handleLogin}
              _hover={{ bg: 'gray.50' }}
            >
              Login to Your Account
            </Button>
            
            <Text fontSize="sm" color="gray.500" textAlign="center" mt={4}>
              By joining, you agree to our{' '}
              <ChakraLink as={RouterLink} to="#" color="green.500" fontWeight="medium">
                Terms of Service
              </ChakraLink>{' '}
              and{' '}
              <ChakraLink as={RouterLink} to="#" color="green.500" fontWeight="medium">
                Privacy Policy
              </ChakraLink>
            </Text>
          </VStack>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
};

export default AuthPopup;
