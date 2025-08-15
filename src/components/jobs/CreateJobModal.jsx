import React, { useState } from 'react';
import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalCloseButton,
  FormControl,
  FormLabel,
  Input,
  Select,
  Textarea,
  NumberInput,
  NumberInputField,
  NumberInputStepper,
  NumberIncrementStepper,
  NumberDecrementStepper,
  Button,
  VStack,
  useToast,
  HStack,
  Tag,
  TagLabel,
  TagCloseButton,
  Flex,
  Text,
  Box,
  FormHelperText,
  FormErrorMessage,
  Icon,
} from '@chakra-ui/react';
import { FaMagic, FaPlus } from 'react-icons/fa';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '../../firebase';
import { useAuthState } from 'react-firebase-hooks/auth';

const CreateJobModal = ({ isOpen, onClose }) => {
  const [user] = useAuthState(auth);
  const toast = useToast();
  const [jobTitle, setJobTitle] = useState('');
  const [jobDomain, setJobDomain] = useState('');
  const [jobDuration, setJobDuration] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [jobBudget, setJobBudget] = useState(0);
  const [jobDeadline, setJobDeadline] = useState('');
  const [jobSkills, setJobSkills] = useState([]);
  const [skillInput, setSkillInput] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

  const handleAddSkill = () => {
    if (skillInput && !jobSkills.includes(skillInput)) {
      setJobSkills([...jobSkills, skillInput]);
      setSkillInput('');
    }
  };

  const handleRemoveSkill = (skill) => {
    setJobSkills(jobSkills.filter((s) => s !== skill));
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!jobTitle.trim()) newErrors.title = 'Job title is required';
    if (!jobDomain) newErrors.domain = 'Domain is required';
    if (!jobDuration) newErrors.duration = 'Duration is required';
    if (!jobDescription.trim()) newErrors.description = 'Description is required';
    if (jobSkills.length === 0) newErrors.skills = 'At least one skill is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handlePostJob = async () => {
    if (!user) {
      toast({
        title: 'Authentication Required',
        description: 'Please log in to post a job',
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    // Validate form
    if (!validateForm()) {
      toast({
        title: 'Form Validation Error',
        description: 'Please check the form for errors and try again.',
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const jobData = {
        title: jobTitle,
        domain: jobDomain,
        duration: jobDuration,
        description: jobDescription,
        skills: jobSkills,
        budget: Number(jobBudget),
        deadline: jobDeadline,
        userId: user.uid,
        userEmail: user.email,
        userName: user.displayName || 'Anonymous',
        userPhotoURL: user.photoURL || '',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        status: 'open',
        proposals: 0,
      };

      await addDoc(collection(db, 'jobs'), jobData);

      toast({
        title: 'Job Posted',
        description: 'Your job has been posted successfully!',
        status: 'success',
        duration: 3000,
        isClosable: true,
      });

      // Reset form
      setJobTitle('');
      setJobDomain('');
      setJobDuration('');
      setJobDescription('');
      setJobBudget(0);
      setJobDeadline('');
      setJobSkills([]);
      setSkillInput('');
      setErrors({});
      onClose();
    } catch (error) {
      console.error('Error posting job:', error);
      toast({
        title: 'Error',
        description: 'Failed to post job. Please try again.',
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="xl">
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>Post a New Job</ModalHeader>
        <ModalCloseButton />
        <ModalBody pb={6}>
          <VStack spacing={4} align="stretch">
            <FormControl isRequired isInvalid={errors.title}>
              <FormLabel fontWeight="medium">Job Title</FormLabel>
              <Input
                placeholder="e.g., Senior React Developer"
                value={jobTitle}
                onChange={(e) => setJobTitle(e.target.value)}
              />
              {errors.title && <FormErrorMessage>{errors.title}</FormErrorMessage>}
            </FormControl>

            <FormControl isRequired isInvalid={errors.domain}>
              <FormLabel fontWeight="medium">Domain/Technology</FormLabel>
              <Select
                placeholder="Select domain"
                value={jobDomain}
                onChange={(e) => setJobDomain(e.target.value)}
              >
                <option value="Graphics & Design">Graphics & Design</option>
                <option value="Programming & Tech">Programming & Tech</option>
                <option value="Digital Marketing">Digital Marketing</option>
                <option value="Video & Animation">Video & Animation</option>
                <option value="Writing & Translation">Writing & Translation</option>
                <option value="Music & Audio">Music & Audio</option>
                <option value="Business">Business</option>
                <option value="Finance">Finance</option>
                <option value="AI Services">AI Services</option>
                <option value="Personal Growth">Personal Growth</option>
              </Select>
              {errors.domain && <FormErrorMessage>{errors.domain}</FormErrorMessage>}
            </FormControl>

            <FormControl isRequired isInvalid={errors.duration}>
              <FormLabel fontWeight="medium">Duration</FormLabel>
              <Select
                placeholder="Select duration"
                value={jobDuration}
                onChange={(e) => setJobDuration(e.target.value)}
              >
                <option value="Short-term">Short-term</option>
                <option value="Medium-term">Medium-term</option>
                <option value="Long-term">Long-term</option>
              </Select>
              {errors.duration && <FormErrorMessage>{errors.duration}</FormErrorMessage>}
            </FormControl>

            <FormControl isRequired isInvalid={errors.description}>
              <FormLabel fontWeight="medium">Description/Objective</FormLabel>
              <Textarea
                placeholder="Describe the job requirements and objectives..."
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                rows={6}
              />
              {errors.description && <FormErrorMessage>{errors.description}</FormErrorMessage>}
            </FormControl>

            <FormControl isRequired isInvalid={errors.skills}>
              <FormLabel fontWeight="medium">Skills Required</FormLabel>
              <HStack>
                <Input
                  placeholder="Add a skill and press Enter or +"
                  value={skillInput}
                  onChange={(e) => setSkillInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddSkill();
                    }
                  }}
                />
                <Button
                  onClick={handleAddSkill}
                  colorScheme="green"
                  size="md"
                  leftIcon={<Icon as={FaPlus} />}
                >
                  Add
                </Button>
              </HStack>
              <Flex wrap="wrap" mt={2} gap={2}>
                {jobSkills.map((skill) => (
                  <Tag key={skill} colorScheme="green" borderRadius="full" size="md">
                    <TagLabel>{skill}</TagLabel>
                    <TagCloseButton onClick={() => handleRemoveSkill(skill)} />
                  </Tag>
                ))}
              </Flex>
              {errors.skills && <FormErrorMessage>{errors.skills}</FormErrorMessage>}
            </FormControl>

            <FormControl>
              <FormLabel fontWeight="medium">Budget (USD)</FormLabel>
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
              <FormHelperText>Optional. Leave at 0 for negotiable budget.</FormHelperText>
            </FormControl>

            <FormControl>
              <FormLabel fontWeight="medium">Deadline</FormLabel>
              <Input
                type="date"
                value={jobDeadline}
                onChange={(e) => setJobDeadline(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
              />
              <FormHelperText>Optional. When do you need this job completed?</FormHelperText>
            </FormControl>

            <Button
              colorScheme="green"
              width="full"
              onClick={handlePostJob}
              isLoading={isSubmitting}
              loadingText="Posting Job..."
              size="lg"
              mt={2}
            >
              Post Job
            </Button>
          </VStack>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
};

export default CreateJobModal;
