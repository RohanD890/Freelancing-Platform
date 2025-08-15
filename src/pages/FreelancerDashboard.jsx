import React, { useEffect, useState } from 'react';
import { Box, Container, Heading, Button, VStack, Text, HStack, Flex, Avatar, useColorModeValue } from '@chakra-ui/react';
import { useNavigate } from 'react-router-dom';
import { useAuthState } from 'react-firebase-hooks/auth';
import { auth } from '../firebase';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../firebase';

const FreelancerDashboard = () => {
  const [user] = useAuthState(auth);
  const navigate = useNavigate();
  const [postedGigs, setPostedGigs] = useState([]);
  const cardBg = useColorModeValue('white', 'gray.800');
  const accent = '#1dbf73';

  useEffect(() => {
    const fetchGigs = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, 'gigs'));
        const gigsData = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setPostedGigs(gigsData);
      } catch (error) {
        // Optionally handle error
      }
    };
    fetchGigs();
  }, []);

  return (
    <Box minH="100vh" bgGradient="linear(to-br, #f7f7f7, #e5f5ec, #f0f9ff)" py={10} px={{ base: 2, md: 8 }}>
      <Container maxW="container.lg">
        <Flex align="center" gap={4} mb={8}>
          <Avatar size="lg" name={user?.displayName || user?.email || 'Freelancer'} bg={accent} color="white" />
          <Box>
            <Heading size="lg">Welcome, {user?.displayName || user?.email || 'Freelancer'}!</Heading>
            <Text color="gray.600">Manage your gigs and orders</Text>
          </Box>
        </Flex>
        <Button colorScheme="purple" borderRadius="full" mb={8} onClick={() => navigate('/gigs')}>Post a New Gig</Button>
        <Heading size="md" mb={4}>Your Posted Gigs</Heading>
        <VStack spacing={4} align="stretch">
          {postedGigs.length === 0 ? (
            <Text color="gray.500">You haven't posted any gigs yet.</Text>
          ) : (
            postedGigs.map(gig => (
              <Flex key={gig.id} bg={cardBg} p={4} borderRadius="2xl" boxShadow="md" justify="space-between" align="center">
                <Box>
                  <Text fontWeight="bold" fontSize="lg">{gig.title}</Text>
                  <Text fontSize="sm" color="gray.500">Status: {gig.status || 'Active'}</Text>
                </Box>
                <HStack>
                  <Text color="purple.500">{gig.orders || 0} Orders</Text>
                  <Button size="sm" colorScheme="gray" variant="outline" borderRadius="full">Edit</Button>
                  <Button size="sm" colorScheme="red" variant="outline" borderRadius="full">Delete</Button>
                </HStack>
              </Flex>
            ))
          )}
        </VStack>
      </Container>
    </Box>
  );
};

export default FreelancerDashboard; 