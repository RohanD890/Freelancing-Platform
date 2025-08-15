import React from 'react';
import { Box, Container, Heading, Text, Button, Stack } from '@chakra-ui/react';
import { useNavigate } from 'react-router-dom';

const SimpleJobPage = () => {
  const navigate = useNavigate();
  
  return (
    <Container maxW="container.xl" py={8}>
      <Stack spacing={6}>
        <Heading as="h1" size="xl">Jobs Marketplace</Heading>
        <Text fontSize="lg">Find your next opportunity or post a job.</Text>
        
        <Box p={6} bg="white" borderRadius="lg" boxShadow="md">
          <Heading size="md" mb={4}>Featured Jobs</Heading>
          <Stack spacing={4}>
            {[
              { title: 'Frontend Developer', company: 'Tech Solutions', salary: '$5000' },
              { title: 'Backend Developer', company: 'Digital Creations', salary: '$6000' },
              { title: 'Fullstack Developer', company: 'Innovative Apps', salary: '$7000' }
            ].map((job, index) => (
              <Box key={index} p={4} borderWidth="1px" borderRadius="md">
                <Heading size="sm">{job.title}</Heading>
                <Text>{job.company} · {job.salary}</Text>
                <Button size="sm" colorScheme="blue" mt={2}>
                  View Details
                </Button>
              </Box>
            ))}
          </Stack>
        </Box>
        
        <Button colorScheme="green" size="lg" alignSelf="flex-start" onClick={() => alert('Coming soon!')}>
          Post a Job
        </Button>
      </Stack>
    </Container>
  );
};

export default SimpleJobPage;
