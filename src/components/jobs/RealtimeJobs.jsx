import React, { useEffect, useState } from 'react';
import { Box, VStack, Text, Badge, Heading } from '@chakra-ui/react';
import { subscribeToData } from '../../utils/realtimeDb';

const RealtimeJobs = () => {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    // Subscribe to real-time job updates
    const unsubscribe = subscribeToData('jobs', (jobsData) => {
      if (jobsData) {
        // Convert object to array and add the key as id
        const jobsArray = Object.entries(jobsData).map(([id, job]) => ({
          id,
          ...job,
        }));
        setJobs(jobsArray);
      } else {
        setJobs([]);
      }
    });

    // Cleanup subscription on unmount
    return () => unsubscribe();
  }, []);

  return (
    <Box p={4}>
      <Heading size="md" mb={4}>Live Job Updates</Heading>
      <VStack spacing={4} align="stretch">
        {jobs.map((job) => (
          <Box
            key={job.id}
            p={4}
            borderWidth="1px"
            borderRadius="lg"
            boxShadow="sm"
            _hover={{ boxShadow: 'md' }}
          >
            <Text fontWeight="bold">{job.title}</Text>
            <Text fontSize="sm" color="gray.600" mt={1}>
              {job.description}
            </Text>
            <Badge colorScheme="green" mt={2}>
              ${job.salary}
            </Badge>
          </Box>
        ))}
        {jobs.length === 0 && (
          <Text color="gray.500" textAlign="center">
            No jobs available
          </Text>
        )}
      </VStack>
    </Box>
  );
};

export default RealtimeJobs;
