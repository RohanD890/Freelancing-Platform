import React, { useState } from 'react';
import {
  Box,
  Container,
  Heading,
  Button,
  FormControl,
  FormLabel,
  Input,
  Textarea,
  NumberInput,
  NumberInputField,
  NumberInputStepper,
  NumberIncrementStepper,
  NumberDecrementStepper,
  useToast,
  VStack,
  HStack,
  Text,
  Tag,
  TagLabel,
  TagCloseButton,
  Flex,
  Select,
} from '@chakra-ui/react';
import { useNavigate } from 'react-router-dom';

const CreateJob = () => {
  const [jobTitle, setJobTitle] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [jobSkills, setJobSkills] = useState([]);
  const [jobBudget, setJobBudget] = useState(0);
  const [jobDeadline, setJobDeadline] = useState('');
  const [jobDomain, setJobDomain] = useState('');
  const [jobDuration, setJobDuration] = useState('');
  const navigate = useNavigate();
  const toast = useToast();

  const handlePostJob = () => {
    if (!jobTitle || !jobDescription || !jobDomain || !jobDuration || jobSkills.length === 0) {
      toast({
        title: 'Error',
        description: 'Please fill in all required fields.',
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    const newJob = {
      id: Date.now(),
      title: jobTitle,
      description: jobDescription,
      domain: jobDomain,
      duration: jobDuration,
      skills: jobSkills,
      budget: jobBudget,
      deadline: jobDeadline,
    };

    // Here you would typically save the job to your backend
    // For now, we'll just show a success message and redirect
    toast({
      title: 'Job Posted',
      description: 'Your job has been posted successfully!',
      status: 'success',
      duration: 3000,
      isClosable: true,
    });

    // Reset form and redirect
    setJobTitle('');
    setJobDescription('');
    setJobDomain('');
    setJobDuration('');
    setJobSkills([]);
    setJobBudget(0);
    setJobDeadline('');
    navigate('/jobs');
  };

  const handleAddSkill = (skill) => {
    if (skill && !jobSkills.includes(skill)) {
      setJobSkills([...jobSkills, skill]);
    }
  };

  const handleRemoveSkill = (skill) => {
    setJobSkills(jobSkills.filter((s) => s !== skill));
  };

  return (
    <Container maxW="container.xl" py={8}>
      <Heading as="h1" size="xl" mb={6}>Post a New Job</Heading>
      <VStack spacing={4} align="stretch">
        <FormControl isRequired>
          <FormLabel>Job Title</FormLabel>
          <Input 
            placeholder="e.g., Senior React Developer"
            value={jobTitle} 
            onChange={(e) => setJobTitle(e.target.value)} 
          />
        </FormControl>

        <FormControl isRequired>
          <FormLabel>Domain/Technology</FormLabel>
          <Select
            placeholder="Select domain"
            value={jobDomain}
            onChange={(e) => setJobDomain(e.target.value)}
          >
            <option value="web-development">Web Development</option>
            <option value="mobile-development">Mobile Development</option>
            <option value="design">Design</option>
            <option value="writing">Writing</option>
            <option value="marketing">Marketing</option>
            <option value="data-science">Data Science</option>
            <option value="other">Other</option>
          </Select>
        </FormControl>

        <FormControl isRequired>
          <FormLabel>Duration</FormLabel>
          <Select
            placeholder="Select duration"
            value={jobDuration}
            onChange={(e) => setJobDuration(e.target.value)}
          >
            <option value="less-than-1-month">Less than 1 month</option>
            <option value="1-3-months">1-3 months</option>
            <option value="3-6-months">3-6 months</option>
            <option value="more-than-6-months">More than 6 months</option>
          </Select>
        </FormControl>

        <FormControl isRequired>
          <FormLabel>Description</FormLabel>
          <Textarea 
            placeholder="Describe the job requirements and objectives..."
            value={jobDescription} 
            onChange={(e) => setJobDescription(e.target.value)}
            rows={6}
          />
        </FormControl>

        <FormControl isRequired>
          <FormLabel>Skills</FormLabel>
          <HStack>
            <Input 
              placeholder="Add a skill" 
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleAddSkill(e.target.value);
                  e.target.value = '';
                }
              }} 
            />
            <Button onClick={() => {
              const input = document.querySelector('input[placeholder="Add a skill"]');
              handleAddSkill(input.value);
              input.value = '';
            }}>
              Add
            </Button>
          </HStack>
          <Flex wrap="wrap" mt={2}>
            {jobSkills.map((skill) => (
              <Tag key={skill} m={1}>
                <TagLabel>{skill}</TagLabel>
                <TagCloseButton onClick={() => handleRemoveSkill(skill)} />
              </Tag>
            ))}
          </Flex>
        </FormControl>

        <FormControl>
          <FormLabel>Budget (USD)</FormLabel>
          <NumberInput 
            min={0} 
            value={jobBudget} 
            onChange={(value) => setJobBudget(value)}
          >
            <NumberInputField />
            <NumberInputStepper>
              <NumberIncrementStepper />
              <NumberDecrementStepper />
            </NumberInputStepper>
          </NumberInput>
        </FormControl>

        <FormControl>
          <FormLabel>Deadline</FormLabel>
          <Input 
            type="date" 
            value={jobDeadline} 
            onChange={(e) => setJobDeadline(e.target.value)} 
          />
        </FormControl>

        <Button colorScheme="blue" onClick={handlePostJob}>Post Job</Button>
      </VStack>
    </Container>
  );
};

export default CreateJob; 