import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Heading,
  Text,
  VStack,
  HStack,
  Button,
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  Badge,
  Divider,
  Textarea,
  useToast,
} from '@chakra-ui/react';
import { useSelector, useDispatch } from 'react-redux';
import { useParams, useNavigate } from 'react-router-dom';
import { submitProposal } from '../store/slices/jobSlice';

const JobDetails = () => {
  const { id } = useParams();
  const { jobs, loading } = useSelector((state) => state.jobs);
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const toast = useToast();

  const [proposal, setProposal] = useState({
    coverLetter: '',
    bidAmount: '',
    estimatedDuration: '',
  });

  const job = jobs.find((j) => j.id === parseInt(id));

  useEffect(() => {
    if (!job) {
      navigate('/jobs');
    }
  }, [job, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProposal((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await dispatch(submitProposal({ jobId: id, ...proposal })).unwrap();
      toast({
        title: 'Proposal submitted',
        status: 'success',
        duration: 3000,
        isClosable: true,
      });
      navigate('/dashboard');
    } catch (error) {
      toast({
        title: 'Error submitting proposal',
        description: error.message,
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
    }
  };

  if (loading || !job) {
    return (
      <Box textAlign="center" py={10}>
        <Text>Loading...</Text>
      </Box>
    );
  }

  return (
    <Container maxW="container.xl" py={8}>
      <Box>
        <Heading mb={6}>Job Details</Heading>
        {/* Job details and application functionality will be added here */}
      </Box>
    </Container>
  );
};

export default JobDetails; 