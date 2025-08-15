import React from 'react';
import { Box, Container, Heading, Button, VStack, Text, HStack, Flex, Avatar, useColorModeValue } from '@chakra-ui/react';
import { useNavigate } from 'react-router-dom';
import { useAuthState } from 'react-firebase-hooks/auth';
import { auth } from '../firebase';

const postedJobs = [
  // Example jobs, replace with real data from Firestore
  { id: 1, title: 'Build a React Website', status: 'Open', proposals: 5 },
  { id: 2, title: 'Design a Logo', status: 'Closed', proposals: 12 },
];

const ClientDashboard = () => {
  const [user] = useAuthState(auth);
  const navigate = useNavigate();
  const cardBg = useColorModeValue('white', 'gray.800');
  const accent = '#1dbf73';

  return (
    <Box minH="100vh" bgGradient="linear(to-br, #f7f7f7, #e5f5ec, #f0f9ff)" py={10} px={{ base: 2, md: 8 }}>
      <Container maxW="container.lg">
        <Flex align="center" gap={4} mb={8}>
          <Avatar size="lg" name={user?.displayName || user?.email || 'Client'} bg={accent} color="white" />
          <Box>
            <Heading size="lg">Welcome, {user?.displayName || user?.email || 'Client'}!</Heading>
            <Text color="gray.600">Manage your job postings and proposals</Text>
          </Box>
        </Flex>
        <Button colorScheme="teal" borderRadius="full" mb={8} onClick={() => navigate('/jobs/create')}>Post a New Job</Button>
        <Heading size="md" mb={4}>Your Posted Jobs</Heading>
        <VStack spacing={4} align="stretch">
          {postedJobs.length === 0 ? (
            <Text color="gray.500">You haven't posted any jobs yet.</Text>
          ) : (
            postedJobs.map(job => (
              <Flex key={job.id} bg={cardBg} p={4} borderRadius="2xl" boxShadow="md" justify="space-between" align="center">
                <Box>
                  <Text fontWeight="bold" fontSize="lg">{job.title}</Text>
                  <Text fontSize="sm" color="gray.500">Status: {job.status}</Text>
                </Box>
                <HStack>
                  <Text color="teal.500">{job.proposals} Proposals</Text>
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

export default ClientDashboard; 