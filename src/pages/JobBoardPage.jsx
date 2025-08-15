import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Heading,
  Text,
  Button,
  Flex,
  VStack,
  HStack,
  Tag,
  TagLabel,
  TagCloseButton,
  Badge,
  Divider,
  Avatar,
  useColorModeValue,
  Input,
  Select,
  InputGroup,
  InputLeftElement,
  Icon,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalCloseButton,
  FormControl,
  FormLabel,
  Textarea,
  Image,
  Grid,
  useDisclosure,
  NumberInput,
  NumberInputField,
  NumberInputStepper,
  NumberIncrementStepper,
  NumberDecrementStepper,
  useToast,
  Spinner,
  Center,
  Alert,
  AlertIcon,
} from '@chakra-ui/react';
import { SearchIcon } from '@chakra-ui/icons';
import { useNavigate } from 'react-router-dom';
import { FaMagic, FaPlus } from 'react-icons/fa';
import { collection, addDoc, getDocs, query, orderBy, serverTimestamp } from 'firebase/firestore';
import { useAuthState } from 'react-firebase-hooks/auth';
import { auth, db } from '../firebase';

// Job categories
const CATEGORIES = [
  'Web Development',
  'Mobile Development',
  'UI/UX Design',
  'Graphic Design',
  'Writing & Translation',
  'Digital Marketing',
  'Video & Animation',
  'Music & Audio',
  'Data Science & Analytics',
  'Business',
  'Finance',
  'AI Services',
];

// Sample job images for each category
const JOB_IMAGES = {
  'Web Development': 'https://images.unsplash.com/photo-1661956602944-249bcd04b63f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80',
  'Mobile Development': 'https://images.unsplash.com/photo-1605236453806-6ff36851218e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=774&q=80',
  'UI/UX Design': 'https://images.unsplash.com/photo-1561070791-2526d30994b5?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
  'default': 'https://images.unsplash.com/photo-1586281380117-5a60ae2050cc?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80'
};

const JobBoardPage = () => {
  const navigate = useNavigate();
  const toast = useToast();
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [user] = useAuthState(auth);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isClient, setIsClient] = useState(true); // Toggle between client and freelancer view
  const bgColor = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.700');
  
  // Job posting form states
  const [jobTitle, setJobTitle] = useState('');
  const [jobCategory, setJobCategory] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [jobSkills, setJobSkills] = useState([]);
  const [skillInput, setSkillInput] = useState('');
  const [jobBudget, setJobBudget] = useState(0);
  const [jobDeadline, setJobDeadline] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formErrors, setFormErrors] = useState({});
  const [generatedImage, setGeneratedImage] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  // Jobs state
  const [jobs, setJobs] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');

  // Fetch jobs from Firebase
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        setLoading(true);
        const jobsQuery = query(collection(db, 'jobs'), orderBy('createdAt', 'desc'));
        const querySnapshot = await getDocs(jobsQuery);
        
        if (querySnapshot.empty) {
          // Use sample jobs if no jobs in Firestore
          const sampleJobs = [
            {
              id: 'sample1',
              title: 'Frontend Developer',
              description: 'We are looking for a skilled frontend developer proficient in React.js to join our team.',
              skills: ['React', 'JavaScript', 'HTML/CSS'],
              budget: 5000,
              deadline: '2025-06-15',
              category: 'Web Development',
              postedDate: new Date().toISOString(),
              image: JOB_IMAGES['Web Development'],
              client: {
                name: 'Tech Solutions Inc.',
                rating: 4.8
              }
            },
            {
              id: 'sample2',
              title: 'Backend Developer',
              description: 'Seeking a Node.js developer with experience in building RESTful APIs and working with databases.',
              skills: ['Node.js', 'Express', 'MongoDB'],
              budget: 6000,
              deadline: '2025-06-20',
              category: 'Web Development',
              postedDate: new Date().toISOString(),
              image: JOB_IMAGES['Web Development'],
              client: {
                name: 'Digital Creations',
                rating: 4.5
              }
            },
            {
              id: 'sample3',
              title: 'Fullstack Developer',
              description: 'Looking for a full stack developer who can work on both frontend and backend technologies.',
              skills: ['React', 'Node.js', 'Express', 'MongoDB'],
              budget: 7000,
              deadline: '2025-06-25',
              category: 'Web Development',
              postedDate: new Date().toISOString(),
              image: JOB_IMAGES['Web Development'],
              client: {
                name: 'Innovative Apps',
                rating: 4.9
              }
            },
          ];
          setJobs(sampleJobs);
        } else {
          // Process job data from Firestore
          const jobsData = querySnapshot.docs.map(doc => {
            const data = doc.data();
            return {
              id: doc.id,
              title: data.title || 'Untitled Job',
              description: data.description || 'No description available',
              skills: Array.isArray(data.skills) ? data.skills : [],
              budget: data.budget || 0,
              deadline: data.deadline || 'Flexible',
              category: data.category || 'Uncategorized',
              postedDate: data.postedDate || new Date().toISOString(),
              image: data.image || JOB_IMAGES[data.category] || JOB_IMAGES['default'],
              client: data.client || {
                name: user?.displayName || 'Anonymous',
                rating: 0
              },
              ...data
            };
          });
          setJobs(jobsData);
        }
      } catch (err) {
        console.error('Error fetching jobs:', err);
        setError('Failed to load jobs');
      } finally {
        setLoading(false);
      }
    };
    
    fetchJobs();
  }, []);

  // Function to generate job description
  const generateDescription = () => {
    if (!jobTitle || !jobCategory) {
      toast({
        title: 'Information needed',
        description: 'Please enter a job title and select a category first',
        status: 'warning',
        duration: 3000,
        isClosable: true
      });
      return;
    }

    setIsGenerating(true);
    
    // Set a timeout to simulate AI generation
    setTimeout(() => {
      // Sample descriptions based on categories
      const descriptions = {
        'Web Development': `We are seeking a talented ${jobTitle} with expertise in modern web development frameworks. The ideal candidate should have strong problem-solving skills and be able to work with our team to create responsive and user-friendly web applications. Experience with React, Angular, or Vue.js is required.`,
        'Mobile Development': `Our company is looking for an experienced ${jobTitle} to join our mobile app development team. The candidate should have strong knowledge of iOS/Android development and be able to create high-performance, feature-rich applications.`,
        'UI/UX Design': `We need a creative ${jobTitle} who can translate complex requirements into intuitive user experiences. The ideal candidate will have a strong portfolio demonstrating their design skills and understanding of user-centered design principles.`,
        'default': `We are looking for a skilled ${jobTitle} to join our team. The ideal candidate will have excellent communication skills, be detail-oriented, and have relevant experience in ${jobCategory}.`
      };

      // Generate description based on category
      const generatedDesc = descriptions[jobCategory] || descriptions['default'];
      setJobDescription(generatedDesc);
      
      // Generate image based on category
      setGeneratedImage(JOB_IMAGES[jobCategory] || JOB_IMAGES['default']);
      
      // Generate sample skills based on category
      const skillsByCategory = {
        'Web Development': ['HTML5', 'CSS3', 'JavaScript', 'React', 'Node.js'],
        'Mobile Development': ['Swift', 'Kotlin', 'Flutter', 'React Native', 'Firebase'],
        'UI/UX Design': ['Figma', 'Adobe XD', 'Sketch', 'User Research', 'Wireframing'],
        'default': ['Communication', 'Problem Solving', 'Teamwork']
      };
      
      setJobSkills(skillsByCategory[jobCategory] || skillsByCategory['default']);
      
      setIsGenerating(false);
      
      toast({
        title: 'Generated Successfully',
        description: 'Job description and image have been generated',
        status: 'success',
        duration: 3000,
        isClosable: true
      });
    }, 1500);
  };

  // Function to handle adding a skill
  const handleAddSkill = () => {
    if (skillInput.trim() === '') return;
    if (jobSkills.includes(skillInput.trim())) {
      toast({
        title: 'Duplicate Skill',
        description: 'This skill is already added',
        status: 'warning',
        duration: 2000,
        isClosable: true
      });
      return;
    }
    setJobSkills([...jobSkills, skillInput.trim()]);
    setSkillInput('');
  };

  // Function to handle removing a skill
  const handleRemoveSkill = (skill) => {
    setJobSkills(jobSkills.filter(s => s !== skill));
  };

  // Function to post a job
  const handlePostJob = async (e) => {
    e.preventDefault();
    
    // Form validation
    const errors = {};
    if (!jobTitle.trim()) errors.title = 'Job title is required';
    if (!jobCategory) errors.category = 'Category is required';
    if (!jobDescription.trim()) errors.description = 'Description is required';
    if (jobSkills.length === 0) errors.skills = 'At least one skill is required';
    
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }
    
    if (!user) {
      toast({
        title: 'Authentication Required',
        description: 'Please login to post a job',
        status: 'error',
        duration: 5000,
        isClosable: true
      });
      navigate('/login');
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      // Create the job object
      const jobData = {
        title: jobTitle.trim(),
        category: jobCategory,
        description: jobDescription.trim(),
        skills: jobSkills,
        budget: Number(jobBudget),
        deadline: jobDeadline || null,
        createdAt: serverTimestamp(),
        postedDate: new Date().toISOString(),
        status: 'open',
        image: generatedImage || JOB_IMAGES[jobCategory] || JOB_IMAGES['default'],
        client: {
          id: user.uid,
          name: user.displayName || 'Anonymous',
          email: user.email,
          avatar: user.photoURL || null,
          rating: 0
        }
      };
      
      // Add the job to Firestore
      const docRef = await addDoc(collection(db, 'jobs'), jobData);
      
      toast({
        title: 'Job Posted',
        description: 'Your job has been posted successfully',
        status: 'success',
        duration: 5000,
        isClosable: true
      });
      
      // Reset form
      setJobTitle('');
      setJobCategory('');
      setJobDescription('');
      setJobSkills([]);
      setJobBudget(0);
      setJobDeadline('');
      setGeneratedImage('');
      setFormErrors({});
      onClose();
      
      // Refresh jobs list by adding the new job
      setJobs(prevJobs => [{
        id: docRef.id,
        ...jobData,
        createdAt: new Date()
      }, ...prevJobs]);
      
    } catch (error) {
      console.error('Error posting job:', error);
      toast({
        title: 'Error',
        description: 'Failed to post job. Please try again later.',
        status: 'error',
        duration: 5000,
        isClosable: true
      });
    } finally {
      setIsSubmitting(false);
    }
  };
  
  // Filter jobs based on search term and category
  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         job.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter ? job.category === categoryFilter : true;
    return matchesSearch && matchesCategory;
  });

  return (
    <Box 
      bgGradient="linear(to-br, #f7f7f7, #e5f5ec, #f0f9ff)" 
      minH="100vh" 
      py={10} 
      position="relative"
    >
      {/* Decorative elements */}
      <Box position="absolute" top="-10%" right="-5%" width="400px" height="400px" borderRadius="full" bg="rgba(29,191,115,0.07)" filter="blur(60px)" zIndex={0} />
      <Box position="absolute" bottom="-10%" left="-5%" width="400px" height="400px" borderRadius="full" bg="rgba(59,130,246,0.07)" filter="blur(60px)" zIndex={0} />
      
      <Container maxW="container.xl" position="relative" zIndex={1}>
        <Flex justify="space-between" align="center" mb={8}>
          <Box>
            <Heading as="h1" size="xl" bgGradient="linear(to-r, #1dbf73, #3B82F6)" bgClip="text">Job Board</Heading>
            <Text color="gray.600" mt={1}>Find your next opportunity or post a job</Text>
          </Box>
          <Button 
            colorScheme="green" 
            onClick={onOpen} 
            size="lg"
            leftIcon={<Icon as={FaPlus} />}
            _hover={{
              transform: 'translateY(-2px)',
              boxShadow: 'lg',
            }}
            transition="all 0.2s"
          >
            Post a Job
          </Button>
        </Flex>

        {/* Search and Filter Section */}
        <Box mb={8} bg={bgColor} p={6} borderRadius="lg" boxShadow="sm">
          <VStack spacing={4} align="stretch">
            <InputGroup>
              <InputLeftElement pointerEvents="none">
                <SearchIcon color="gray.400" />
              </InputLeftElement>
              <Input 
                placeholder="Search for jobs..." 
                value={searchTerm} 
                onChange={(e) => setSearchTerm(e.target.value)}
                bg="white"
                _focus={{ borderColor: "green.400" }}
              />
            </InputGroup>
            
            <HStack wrap="wrap" spacing={4}>
              <Select 
                placeholder="All Categories" 
                value={categoryFilter} 
                onChange={(e) => setCategoryFilter(e.target.value)}
                bg="white"
                _focus={{ borderColor: "green.400" }}
                flex="1"
                minW="200px"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </Select>
              
              {/* Toggle view */}
              <HStack spacing={2}>
                <Button 
                  size="sm"
                  variant={isClient ? "solid" : "outline"} 
                  colorScheme="blue" 
                  onClick={() => setIsClient(true)}
                  minW="110px"
                >
                  Client View
                </Button>
                <Button 
                  size="sm"
                  variant={!isClient ? "solid" : "outline"} 
                  colorScheme="blue" 
                  onClick={() => setIsClient(false)}
                  minW="110px"
                >
                  Freelancer View
                </Button>
              </HStack>
            </HStack>
          </VStack>
        </Box>

        {/* Loading state */}
        {loading && (
          <Center p={10}>
            <VStack>
              <Spinner size="xl" color="green.500" thickness="4px" speed="0.65s" />
              <Text mt={4} color="gray.600">Loading jobs...</Text>
            </VStack>
          </Center>
        )}

        {/* Error state */}
        {error && !loading && (
          <Alert status="error" mb={6} borderRadius="md">
            <AlertIcon />
            {error}
          </Alert>
        )}

        {/* Empty state */}
        {!loading && !error && filteredJobs.length === 0 && (
          <Box textAlign="center" p={10} bg="white" borderRadius="lg" boxShadow="sm">
            <Heading size="md" mb={4} color="gray.600">No jobs found</Heading>
            <Text mb={6}>Be the first to post a job that matches your criteria!</Text>
            <Button colorScheme="green" onClick={onOpen}>Post a Job</Button>
          </Box>
        )}

        {/* Jobs Grid */}
        {!loading && !error && filteredJobs.length > 0 && (
          <Grid templateColumns={{ base: '1fr', md: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' }} gap={6}>
            {filteredJobs.map((job) => (
              <Box
                key={job.id}
                bg="white"
                borderRadius="lg"
                overflow="hidden"
                boxShadow="sm"
                _hover={{ transform: 'translateY(-4px)', boxShadow: 'md' }}
                transition="all 0.2s"
                cursor="pointer"
                onClick={() => navigate(`/jobs/${job.id}`)}
              >
                <Image
                  src={job.image}
                  alt={job.title}
                  height="200px"
                  width="100%"
                  objectFit="cover"
                  fallbackSrc="https://via.placeholder.com/300?text=Job+Image"
                />
                
                <Box p={5}>
                  <HStack justify="space-between" mb={2}>
                    <Badge colorScheme="green" px={2} py={1} borderRadius="full">
                      {job.category || 'Uncategorized'}
                    </Badge>
                    <Text fontWeight="bold" color="green.500">${job.budget || 'Negotiable'}</Text>
                  </HStack>
                  
                  <Heading as="h3" size="md" mb={2} noOfLines={2}>
                    {job.title}
                  </Heading>
                  
                  <Text color="gray.600" fontSize="sm" mb={3} noOfLines={3}>
                    {job.description}
                  </Text>
                  
                  <Flex wrap="wrap" gap={2} mb={4}>
                    {job.skills.slice(0, 3).map((skill) => (
                      <Tag key={skill} size="sm" colorScheme="blue" variant="subtle">
                        <TagLabel>{skill}</TagLabel>
                      </Tag>
                    ))}
                    {job.skills.length > 3 && (
                      <Tag size="sm" colorScheme="gray" variant="subtle">
                        <TagLabel>+{job.skills.length - 3} more</TagLabel>
                      </Tag>
                    )}
                  </Flex>
                  
                  <Divider my={3} />
                  
                  <Flex justify="space-between" align="center">
                    <HStack>
                      <Avatar size="sm" name={job.client?.name} src={job.client?.avatar} />
                      <Box>
                        <Text fontWeight="medium" fontSize="sm">{job.client?.name}</Text>
                        <Text fontSize="xs" color="gray.500">
                          {job.client?.rating ? `${job.client.rating} ★` : 'New Client'}
                        </Text>
                      </Box>
                    </HStack>
                    
                    <Text fontSize="xs" color="gray.500">
                      {typeof job.postedDate === 'string' ? new Date(job.postedDate).toLocaleDateString() : 'Recently'}
                    </Text>
                  </Flex>
                  
                  {!isClient && (
                    <Button
                      mt={3}
                      width="full"
                      colorScheme="green"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/messages?client=${job.client?.id || 'unknown'}`);
                      }}
                    >
                      Apply Now
                    </Button>
                  )}
                </Box>
              </Box>
            ))}
          </Grid>
        )}
        
        {/* Job Creation Modal */}
        <Modal isOpen={isOpen} onClose={onClose} size="xl">
          <ModalOverlay />
          <ModalContent>
            <ModalHeader bgGradient="linear(to-r, #1dbf73, #3B82F6)" bgClip="text">
              Post a New Job
            </ModalHeader>
            <ModalCloseButton />
            <ModalBody pb={6}>
              <form onSubmit={handlePostJob}>
                <VStack spacing={4} align="stretch">
                  <FormControl isRequired isInvalid={!!formErrors.title}>
                    <FormLabel>Job Title</FormLabel>
                    <Input 
                      value={jobTitle} 
                      onChange={(e) => setJobTitle(e.target.value)}
                      placeholder="e.g. React Developer for E-commerce Website"
                    />
                    {formErrors.title && <Text color="red.500" fontSize="sm">{formErrors.title}</Text>}
                  </FormControl>
                  
                  <FormControl isRequired isInvalid={!!formErrors.category}>
                    <FormLabel>Category</FormLabel>
                    <Select 
                      value={jobCategory} 
                      onChange={(e) => setJobCategory(e.target.value)}
                      placeholder="Select job category"
                    >
                      {CATEGORIES.map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </Select>
                    {formErrors.category && <Text color="red.500" fontSize="sm">{formErrors.category}</Text>}
                  </FormControl>
                  
                  {/* Auto-generate button for description */}
                  <Flex justify="end">
                    <Button
                      leftIcon={<Icon as={FaMagic} />}
                      colorScheme="purple"
                      variant="outline"
                      onClick={generateDescription}
                      isLoading={isGenerating}
                      loadingText="Generating..."
                      size="sm"
                    >
                      Auto-Generate Details
                    </Button>
                  </Flex>
                  
                  {generatedImage && (
                    <Box borderWidth="1px" borderRadius="lg" overflow="hidden">
                      <Image
                        src={generatedImage}
                        alt="Job Image"
                        width="100%"
                        height="200px"
                        objectFit="cover"
                      />
                      <Box p={2} bg="gray.50">
                        <Text fontSize="sm" textAlign="center">Auto-generated image for {jobCategory}</Text>
                      </Box>
                    </Box>
                  )}
                  
                  <FormControl isRequired isInvalid={!!formErrors.description}>
                    <FormLabel>Job Description</FormLabel>
                    <Textarea
                      value={jobDescription}
                      onChange={(e) => setJobDescription(e.target.value)}
                      placeholder="Describe the job requirements, responsibilities, and expectations..."
                      rows={6}
                    />
                    {formErrors.description && <Text color="red.500" fontSize="sm">{formErrors.description}</Text>}
                  </FormControl>
                  
                  <FormControl isRequired isInvalid={!!formErrors.skills}>
                    <FormLabel>Required Skills</FormLabel>
                    <HStack>
                      <Input
                        value={skillInput}
                        onChange={(e) => setSkillInput(e.target.value)}
                        placeholder="Add a skill and press Enter or Add"
                        onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); handleAddSkill(); }}}
                      />
                      <Button
                        onClick={handleAddSkill}
                        colorScheme="blue"
                        leftIcon={<Icon as={FaPlus} />}
                      >
                        Add
                      </Button>
                    </HStack>
                    
                    <Flex wrap="wrap" mt={3} gap={2}>
                      {jobSkills.map((skill) => (
                        <Tag key={skill} colorScheme="blue" size="md">
                          <TagLabel>{skill}</TagLabel>
                          <TagCloseButton onClick={() => handleRemoveSkill(skill)} />
                        </Tag>
                      ))}
                    </Flex>
                    {formErrors.skills && <Text color="red.500" fontSize="sm">{formErrors.skills}</Text>}
                  </FormControl>
                  
                  <HStack align="start">
                    <FormControl flex="1">
                      <FormLabel>Budget ($)</FormLabel>
                      <NumberInput min={0} value={jobBudget} onChange={(_, val) => setJobBudget(val)}>
                        <NumberInputField />
                        <NumberInputStepper>
                          <NumberIncrementStepper />
                          <NumberDecrementStepper />
                        </NumberInputStepper>
                      </NumberInput>
                      <Text fontSize="xs" color="gray.500">Leave at 0 for negotiable</Text>
                    </FormControl>
                    
                    <FormControl flex="1">
                      <FormLabel>Deadline</FormLabel>
                      <Input
                        type="date"
                        value={jobDeadline}
                        onChange={(e) => setJobDeadline(e.target.value)}
                        min={new Date().toISOString().split('T')[0]}
                      />
                      <Text fontSize="xs" color="gray.500">Optional</Text>
                    </FormControl>
                  </HStack>
                  
                  <Button
                    mt={4}
                    colorScheme="green"
                    type="submit"
                    isLoading={isSubmitting}
                    loadingText="Posting..."
                    size="lg"
                  >
                    Post Job
                  </Button>
                </VStack>
              </form>
            </ModalBody>
          </ModalContent>
        </Modal>
      </Container>
    </Box>
  );
};

export default JobBoardPage;
