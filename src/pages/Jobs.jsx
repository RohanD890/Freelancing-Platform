import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Heading,
  Text,
  Grid,
  Button,
  Input,
  Select,
  HStack,
  VStack,
  Badge,
  InputGroup,
  InputLeftElement,
  Avatar,
  Spacer,
  IconButton,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  MenuDivider,
  Link as ChakraLink,
  Flex,
  useDisclosure,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalCloseButton,
  FormControl,
  FormLabel,
  NumberInput,
  NumberInputField,
  NumberInputStepper,
  NumberIncrementStepper,
  NumberDecrementStepper,
  useToast,
  Tag,
  TagLabel,
  TagCloseButton,
  Textarea,
  Icon,
} from '@chakra-ui/react';
import { SearchIcon, StarIcon, ChevronDownIcon } from '@chakra-ui/icons';
import { Link as RouterLink } from 'react-router-dom';
import { FaBell, FaEnvelope, FaHeart, FaShoppingBag, FaRegLightbulb, FaRegUser, FaArrowRight, FaMagic } from 'react-icons/fa';
import { collection, addDoc, getDocs, query, orderBy, serverTimestamp } from 'firebase/firestore';
import { useAuthState } from 'react-firebase-hooks/auth';
import { auth, db } from '../firebase';

const CATEGORY_LINKS = [
  'Graphics & Design',
  'Programming & Tech',
  'Digital Marketing',
  'Video & Animation',
  'Writing & Translation',
  'Music & Audio',
  'Business',
  'Finance',
  'AI Services',
  'Personal Growth',
];

const Jobs = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('');
  const [budget, setBudget] = useState('');
  const { isOpen, onOpen, onClose } = useDisclosure();
  const toast = useToast();
  const [jobTitle, setJobTitle] = useState('');
  const [jobDomain, setJobDomain] = useState('');
  const [jobDuration, setJobDuration] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [jobSkills, setJobSkills] = useState([]);
  const [jobBudget, setJobBudget] = useState(0);
  const [jobDeadline, setJobDeadline] = useState('');
  const [skillInput, setSkillInput] = useState('');
  const [jobs, setJobs] = useState([]);
  const [user] = useAuthState(auth);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        // Create a query with ordering by createdAt (most recent first)
        const jobsQuery = query(collection(db, 'jobs'), orderBy('createdAt', 'desc'));
        const querySnapshot = await getDocs(jobsQuery);
        
        // Process the data and handle potential missing fields
        const jobsData = querySnapshot.docs.map(doc => {
          const data = doc.data();
          // Ensure all required fields exist to prevent rendering errors
          return {
            id: doc.id,
            title: data.title || 'Untitled Job',
            description: data.description || 'No description available',
            category: data.category || 'Uncategorized',
            skills: Array.isArray(data.skills) ? data.skills : [],
            budget: data.budget || 0,
            postedDate: data.postedDate || new Date().toISOString(),
            type: data.type || 'Full-time',
            paymentType: data.paymentType || 'Fixed',
            client: data.client || {
              name: 'Anonymous Client',
              avatar: 'https://bit.ly/broken-link',
              rating: 0,
              reviews: 0
            },
            featured: data.featured || false,
            urgent: data.urgent || false,
            proposals: data.proposals || 0,
            status: data.status || 'open',
            ...data
          };
        });
        
        setJobs(jobsData);
      } catch (error) {
        console.error('Error fetching jobs:', error);
        toast({
          title: 'Error fetching jobs',
          description: 'Failed to load jobs. Please try again later.',
          status: 'error',
          duration: 5000,
          isClosable: true
        });
      }
    };
    fetchJobs();
  }, [toast]);

  const filteredJobs = jobs.filter(job => {
    // Safely handle potential undefined values with optional chaining
    const matchesSearch = !searchTerm || 
      (job.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
       job.description?.toLowerCase().includes(searchTerm.toLowerCase()));
       
    const matchesCategory = !category || job.category === category;
    
    const matchesBudget = !budget || 
      (job.budget !== undefined && String(job.budget).includes(budget));
      
    return matchesSearch && matchesCategory && matchesBudget;
  });

  const handleAddSkill = () => {
    if (skillInput && !jobSkills.includes(skillInput)) {
      setJobSkills([...jobSkills, skillInput]);
      setSkillInput('');
    }
  };

  const handleRemoveSkill = (skill) => {
    setJobSkills(jobSkills.filter((s) => s !== skill));
  };

  const handlePostJob = async (e) => {
    e.preventDefault(); // Always prevent default form submission
    
    // Check if user is authenticated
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
    
    // Validate required fields
    if (!jobTitle || !jobDomain || !jobDuration || !jobDescription || jobSkills.length === 0) {
      toast({
        title: 'Error',
        description: 'Please fill in all required fields and add at least one skill.',
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    setIsSubmitting(true);

    try {
      // Create job document with proper structure
      const jobData = {
        title: jobTitle,
        category: jobDomain,
        type: jobDuration,
        description: jobDescription,
        skills: jobSkills,
        budget: Number(jobBudget) || 0,
        deadline: jobDeadline,
        createdAt: serverTimestamp(),
        postedDate: new Date().toISOString(),
        status: 'open',
        proposals: 0,
        client: {
          id: user.uid,
          name: user.displayName || 'Anonymous Client',
          email: user.email,
          avatar: user.photoURL || 'https://bit.ly/broken-link',
          rating: 0,
          reviews: 0
        },
        paymentType: 'Fixed',
        featured: false,
        urgent: false
      };

      // Add the job to Firestore
      const docRef = await addDoc(collection(db, 'jobs'), jobData);
      
      // Add the job to local state with the document ID
      const newJob = { id: docRef.id, ...jobData };
      setJobs(prevJobs => [...prevJobs, newJob]);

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
      setJobSkills([]);
      setJobBudget(0);
      setJobDeadline('');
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

  const generateDescription = () => {
    if (!jobTitle) {
      toast({
        title: 'Error',
        description: 'Please enter a job title first',
        status: 'warning',
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    const templates = {
      'web-development': `We are looking for a skilled web developer to help with our project. The ideal candidate should have:

• Strong experience in modern web technologies
• Ability to work independently and meet deadlines
• Good communication skills
• Attention to detail and problem-solving abilities

Project Details:
- ${jobTitle}
- Clean, responsive design
- Cross-browser compatibility
- Performance optimization

Please include your relevant experience and portfolio in your application.`,

      'mobile-development': `We are seeking a talented mobile developer for our project. The ideal candidate should have:

• Experience in mobile app development
• Strong knowledge of mobile UI/UX principles
• Ability to work with APIs and backend services
• Good problem-solving skills

Project Details:
- ${jobTitle}
- Native or cross-platform development
- Clean, intuitive user interface
- Performance optimization

Please share your previous mobile app projects in your application.`,

      'design': `We are looking for a creative designer to help with our project. The ideal candidate should have:

• Strong portfolio showcasing design skills
• Experience with design tools and software
• Understanding of design principles and trends
• Good communication skills

Project Details:
- ${jobTitle}
- Modern, clean design aesthetic
- Attention to detail
- Brand consistency

Please include your portfolio and relevant experience in your application.`,

      'writing': `We are seeking a skilled writer for our project. The ideal candidate should have:

• Strong writing and editing skills
• Experience in content creation
• Good research abilities
• Attention to detail

Project Details:
- ${jobTitle}
- High-quality, engaging content
- SEO optimization
- Proper grammar and style

Please share writing samples with your application.`,

      'marketing': `We are looking for a marketing professional to help with our project. The ideal candidate should have:

• Experience in digital marketing
• Knowledge of marketing strategies
• Analytical skills
• Good communication abilities

Project Details:
- ${jobTitle}
- Strategic marketing approach
- Data-driven decisions
- ROI tracking

Please include your marketing experience and results in your application.`,

      'data-science': `We are seeking a data scientist for our project. The ideal candidate should have:

• Strong analytical skills
• Experience with data analysis tools
• Knowledge of machine learning
• Good problem-solving abilities

Project Details:
- ${jobTitle}
- Data analysis and modeling
- Clear insights and recommendations
- Documentation of findings

Please share your relevant experience and projects in your application.`
    };

    const defaultTemplate = `We are looking for a skilled professional to help with our project. The ideal candidate should have:

• Relevant experience in the field
• Strong problem-solving abilities
• Good communication skills
• Ability to work independently

Project Details:
- ${jobTitle}
- High-quality deliverables
- Meeting deadlines
- Professional approach

Please include your relevant experience in your application.`;

    const description = templates[jobDomain] || defaultTemplate;
    setJobDescription(description);
  };

  return (
    <Box
      bgGradient="linear(to-br, #f7f7f7, #e5f5ec, #f0f9ff)"
      minH="100vh"
      pb={10}
      position="relative"
      overflow="hidden"
    >
      {/* Decorative blurred circles */}
      <Box position="absolute" top="-10%" left="-10%" width="400px" height="400px" borderRadius="full" bg="rgba(29,191,115,0.10)" filter="blur(60px)" zIndex={0} />
      <Box position="absolute" bottom="-10%" right="-10%" width="400px" height="400px" borderRadius="full" bg="rgba(59,130,246,0.10)" filter="blur(60px)" zIndex={0} />
      {/* Top Bar with icons and profile */}
      <Box bg="white" px={4} py={2} borderBottom="1px solid #eee" position="sticky" top={0} zIndex={999}>
        <Container maxW="container.xl">
          <Flex align="center">
            <Spacer />
            <HStack spacing={4}>
              <ChakraLink as={RouterLink} to="#" color="#1dbf73" fontWeight="bold" fontSize="sm" _hover={{ textDecoration: 'underline' }}>
                Try Go
              </ChakraLink>
              <ChakraLink as={RouterLink} to="#" color="#1dbf73" fontWeight="bold" fontSize="sm" _hover={{ textDecoration: 'underline' }}>
                Switch to Selling
              </ChakraLink>
              <IconButton icon={<FaBell />} aria-label="Notifications" variant="ghost" size="sm" />
              <IconButton icon={<FaEnvelope />} aria-label="Messages" variant="ghost" size="sm" />
              <IconButton icon={<FaHeart />} aria-label="Favorites" variant="ghost" size="sm" />
              <IconButton icon={<FaShoppingBag />} aria-label="Orders" variant="ghost" size="sm" />
              <Menu>
                <MenuButton as={Avatar} size="sm" name="User" src="https://bit.ly/broken-link" cursor="pointer" />
                <MenuList>
                  <MenuItem>Profile</MenuItem>
                  <MenuItem>Dashboard</MenuItem>
                  <MenuDivider />
                  <MenuItem>Logout</MenuItem>
                </MenuList>
              </Menu>
            </HStack>
          </Flex>
        </Container>
      </Box>

      {/* Secondary Navbar for categories */}
      <Box bg="white" px={4} borderBottom="1px solid #eee">
        <Container maxW="container.xl">
          <Flex wrap="nowrap" overflowX="auto" py={2} gap={6}>
            {CATEGORY_LINKS.map((cat, idx) => (
              <ChakraLink
                key={idx}
                as={RouterLink}
                to="#"
                color="#404145"
                fontWeight="medium"
                fontSize="sm"
                whiteSpace="nowrap"
                _hover={{ color: '#1dbf73', textDecoration: 'underline' }}
                transition="color 0.2s"
              >
                {cat}
              </ChakraLink>
            ))}
          </Flex>
        </Container>
      </Box>

      {/* Hero Section with dark gradient */}
      <Box
        bgGradient="linear(135deg, #6EE7B7 0%, #3B82F6 50%, #A78BFA 100%)"
        py={16}
        px={2}
        borderBottom="1px solid #eee"
        position="relative"
        overflow="hidden"
      >
        {/* Animated geometric shapes or SVG */}
        <Box position="absolute" top={-10} right={-10} opacity={0.15} zIndex={0}>
          {/* Example SVG or geometric shape */}
          <svg width="220" height="220" viewBox="0 0 220 220" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="110" cy="110" r="110" fill="#A78BFA" />
          </svg>
        </Box>
        <Container maxW="container.xl" position="relative" zIndex={1}>
          <HStack spacing={6} align="center">
            <Box display={{ base: 'none', md: 'block' }}>
              {/* Creative SVG/Icon */}
              {/* <RocketSVG width={90} height={90} /> */}
              <svg width="90" height="90" viewBox="0 0 90 90" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="45" cy="45" r="45" fill="#3B82F6" />
                <path d="M45 20L55 60L45 50L35 60L45 20Z" fill="#fff" />
              </svg>
            </Box>
            <Box>
              <Heading color="#2D3748" size={{ base: 'lg', md: '2xl' }} mb={2} fontWeight="bold" fontFamily="'Poppins', 'Montserrat', sans-serif">
                Discover Unique Jobs
              </Heading>
              <Text fontSize="lg" color="whiteAlpha.900" mb={4} fontWeight="medium">
                Find creative, remote, and tech-forward opportunities tailored for you.
              </Text>
              <HStack gap={3}>
                <Button colorScheme="purple" size="lg" borderRadius="full" boxShadow="0 0 16px #A78BFA55" onClick={onOpen}>
                  Post a Job
                </Button>
                <Button colorScheme="teal" variant="outline" size="lg" borderRadius="full" boxShadow="0 0 8px #6EE7B755">
                  Explore Talent
                </Button>
              </HStack>
            </Box>
          </HStack>
        </Container>
      </Box>

      {/* Main Jobs Section */}
      <Container maxW="container.xl" py={8}>
        <Flex justify="space-between" align="center" mb={6}>
          <Heading>Browse Jobs</Heading>
        </Flex>
        {/* Search and Filters */}
        <VStack spacing={6} align="stretch" mb={8}>
          <HStack spacing={4}>
            <InputGroup>
              <InputLeftElement pointerEvents="none">
                <SearchIcon color="gray.400" />
              </InputLeftElement>
              <Input
                placeholder="Search jobs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </InputGroup>
            <Select
              placeholder="Category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="Web Development">Web Development</option>
              <option value="Design">Design</option>
              <option value="Writing">Writing</option>
              <option value="Marketing">Marketing</option>
            </Select>
            <Select
              placeholder="Budget"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
            >
              <option value="1000">Under $1,000</option>
              <option value="5000">$1,000 - $5,000</option>
              <option value="10000">$5,000 - $10,000</option>
              <option value="10000+">$10,000+</option>
            </Select>
          </HStack>
        </VStack>

        {/* Jobs Grid */}
        <Grid templateColumns={{ base: '1fr', md: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' }} gap={6}>
          {filteredJobs.length > 0 ? filteredJobs.map((job) => (
            <Box
              key={job.id}
              p={6}
              borderWidth={2}
              borderRadius="2xl"
              bg="white"
              boxShadow="0 4px 32px #A78BFA22, 0 1.5px 8px #3B82F655"
              position="relative"
              _hover={{
                transform: 'translateY(-6px) scale(1.03)',
                boxShadow: '0 8px 40px #A78BFA44, 0 2px 12px #3B82F688',
                borderColor: '#A78BFA',
              }}
              transition="all 0.25s cubic-bezier(.4,2,.6,1)"
            >
              {/* Featured/Urgent Badges */}
              {job.featured && (
                <Badge colorScheme="yellow" position="absolute" top={3} right={3} zIndex={1}>Featured</Badge>
              )}
              {job.urgent && (
                <Badge colorScheme="red" position="absolute" top={3} left={3} zIndex={1}>Urgent</Badge>
              )}
              <VStack align="stretch" spacing={4}>
                {/* Client Info */}
                <HStack spacing={3} mb={1}>
                  <Avatar size="sm" name={job.client?.name} src={job.client?.avatar} />
                  <Box>
                    <Text fontWeight="bold" fontSize="sm">{job.client?.name || 'Client'}</Text>
                    <HStack spacing={1} fontSize="xs" color="yellow.500">
                      <StarIcon boxSize={3} />
                      <Text>{job.client?.rating || '4.9'}</Text>
                      <Text color="gray.400">({job.client?.reviews || 0})</Text>
                    </HStack>
                  </Box>
                </HStack>
                {/* Job Title */}
                <Heading size="md" mb={1} fontFamily="'Poppins', 'Montserrat', sans-serif">
                  {job.title}
                </Heading>
                {/* Job Type/Tags */}
                <HStack spacing={2} mb={1}>
                  <Badge colorScheme="purple">{job.category || 'General'}</Badge>
                  <Badge colorScheme="purple" variant="outline">{job.type || 'Any'}</Badge>
                  <Badge colorScheme="purple" variant="outline">{job.paymentType || 'Fixed'}</Badge>
                </HStack>
                {/* Description */}
                <Text color="gray.600" noOfLines={3}>{job.description}</Text>
                {/* Skills */}
                <Box>
                  <Text fontWeight="bold" mb={1} fontSize="sm">Required Skills:</Text>
                  <HStack spacing={2} flexWrap="wrap">
                    {job.skills.map((skill, index) => (
                      <Badge key={index} colorScheme="purple" variant="subtle">{skill}</Badge>
                    ))}
                  </HStack>
                </Box>
                {/* Proposals and Budget */}
                <Flex justify="space-between" align="center" mt={2}>
                  <HStack spacing={2}>
                    <Badge colorScheme="gray" variant="subtle">{job.proposals} Proposals</Badge>
                    <Badge colorScheme="purple" variant="solid" fontSize="md" px={2} py={1}>
                      ${job.budget} {job.paymentType === 'Hourly' ? '/hr' : ''}
                    </Badge>
                  </HStack>
                  <Text fontSize="xs" color="gray.500">Posted {new Date(job.postedDate).toLocaleDateString()}</Text>
                </Flex>
                {/* Action Buttons */}
                <Flex gap={2} mt={2}>
                  <IconButton icon={<FaHeart />} aria-label="Save Job" variant="ghost" colorScheme="pink" />
                  <Button
                    as={RouterLink}
                    to={`/jobs/${job.id}`}
                    colorScheme="purple"
                    flex={1}
                    rightIcon={<FaArrowRight />}
                  >
                    Apply Now
                  </Button>
                </Flex>
              </VStack>
            </Box>
          )) : (
            <Box 
              gridColumn={{ md: 'span 2', lg: 'span 3' }} 
              textAlign="center" 
              py={16} 
              bg="white" 
              borderRadius="xl"
              boxShadow="md"
            >
              <Icon as={FaRegLightbulb} w={12} h={12} color="purple.300" mb={4} />
              <Heading size="md" mb={2}>No Jobs Found</Heading>
              <Text color="gray.600">
                We couldn't find any jobs matching your search criteria.
              </Text>
              <Button 
                mt={6} 
                colorScheme="purple" 
                onClick={() => {
                  setSearchTerm('');
                  setCategory('');
                  setBudget('');
                }}
              >
                Clear Filters
              </Button>
            </Box>
          )}
        </Grid>



        {/* Job Post Modal */}
        <Modal isOpen={isOpen} onClose={() => { onClose(); }} size="lg" isCentered>
          <ModalOverlay />
          <ModalContent borderRadius="2xl" boxShadow="0 8px 48px rgba(29,191,115,0.10)">
            <ModalHeader textAlign="center" fontWeight="bold" fontSize="2xl" color="#1dbf73">
              <Flex align="center" justify="center" mb={2}>
                <Box bg="#e5f5ec" borderRadius="full" p={3} mr={2}>
                  <Icon as={FaMagic} w={8} h={8} color="#1dbf73" />
                </Box>
                Post a Job
              </Flex>
            </ModalHeader>
            <ModalCloseButton />
            <ModalBody>
              <VStack spacing={6} align="stretch">
                <form onSubmit={handlePostJob}>
                  <VStack spacing={5} align="stretch">
                    <FormControl isRequired isInvalid={errors.title}>
                      <FormLabel fontWeight="medium" color="gray.700">Job Title</FormLabel>
                      <Input 
                        value={jobTitle} 
                        onChange={e => setJobTitle(e.target.value)} 
                        placeholder="e.g. Build a React Website" 
                      />
                      {errors.title && <Text color="red.500" fontSize="sm" mt={1}>{errors.title}</Text>}
                    </FormControl>
                    <FormControl isRequired isInvalid={errors.domain}>
                      <FormLabel fontWeight="medium" color="gray.700">Domain / Category</FormLabel>
                      <Select 
                        value={jobDomain} 
                        onChange={e => setJobDomain(e.target.value)} 
                        placeholder="Select domain"
                      >
                        {CATEGORY_LINKS.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                      </Select>
                      {errors.domain && <Text color="red.500" fontSize="sm" mt={1}>{errors.domain}</Text>}
                    </FormControl>
                    <FormControl isRequired isInvalid={errors.duration}>
                      <FormLabel fontWeight="medium" color="gray.700">Duration</FormLabel>
                      <Select 
                        value={jobDuration} 
                        onChange={e => setJobDuration(e.target.value)} 
                        placeholder="Select duration"
                      >
                        <option value="Short-term">Short-term</option>
                        <option value="Medium-term">Medium-term</option>
                        <option value="Long-term">Long-term</option>
                      </Select>
                      {errors.duration && <Text color="red.500" fontSize="sm" mt={1}>{errors.duration}</Text>}
                    </FormControl>
                    <FormControl isRequired isInvalid={errors.description}>
                      <FormLabel fontWeight="medium" color="gray.700">Description</FormLabel>
                      <Textarea 
                        value={jobDescription} 
                        onChange={e => setJobDescription(e.target.value)} 
                        placeholder="Describe your project..." 
                        rows={4} 
                      />
                      <Button 
                        mt={2} 
                        size="sm" 
                        leftIcon={<FaMagic />} 
                        colorScheme="green" 
                        variant="ghost" 
                        onClick={generateDescription}
                      >
                        Auto-generate Description
                      </Button>
                      {errors.description && <Text color="red.500" fontSize="sm" mt={1}>{errors.description}</Text>}
                    </FormControl>
                    <FormControl isRequired isInvalid={errors.skills}>
                      <FormLabel fontWeight="medium" color="gray.700">Skills Required</FormLabel>
                      <HStack>
                        <Input 
                          value={skillInput} 
                          onChange={e => setSkillInput(e.target.value)} 
                          placeholder="Add a skill and press Enter or +" 
                          onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); handleAddSkill(); }}}
                        />
                        <Button 
                          onClick={handleAddSkill} 
                          colorScheme="green" 
                          size="sm"
                          leftIcon={<Icon as={FaPlus} />}
                        >
                          Add
                        </Button>
                      </HStack>
                      <Flex wrap="wrap" mt={2} gap={2}>
                        {jobSkills.map(skill => (
                          <Tag key={skill} colorScheme="green" borderRadius="full" size="md">
                            <TagLabel>{skill}</TagLabel>
                            <TagCloseButton onClick={() => handleRemoveSkill(skill)} />
                          </Tag>
                        ))}
                      </Flex>
                      {errors.skills && <Text color="red.500" fontSize="sm" mt={1}>{errors.skills}</Text>}
                    </FormControl>
                    <FormControl>
                      <FormLabel fontWeight="medium" color="gray.700">Budget ($)</FormLabel>
                      <NumberInput min={0} value={jobBudget} onChange={(_, val) => setJobBudget(val)}>
                        <NumberInputField />
                        <NumberInputStepper>
                          <NumberIncrementStepper />
                          <NumberDecrementStepper />
                        </NumberInputStepper>
                      </NumberInput>
                      <Text fontSize="xs" color="gray.500" mt={1}>Optional. Leave at 0 for negotiable budget.</Text>
                    </FormControl>
                    <FormControl>
                      <FormLabel fontWeight="medium" color="gray.700">Deadline</FormLabel>
                      <Input 
                        type="date" 
                        value={jobDeadline} 
                        onChange={e => setJobDeadline(e.target.value)}
                        min={new Date().toISOString().split('T')[0]}
                      />
                      <Text fontSize="xs" color="gray.500" mt={1}>Optional. When do you need this job completed?</Text>
                    </FormControl>
                    <Button 
                      colorScheme="green" 
                      type="submit" 
                      size="lg" 
                      bg="#1dbf73" 
                      _hover={{ bg: "#19a866" }}
                      isLoading={isSubmitting}
                      loadingText="Posting Job..."
                    >
                      Post Job
                    </Button>
                  </VStack>
                </form>
              </VStack>
            </ModalBody>
          </ModalContent>
        </Modal>
      </Container>
    </Box>
  );
};

export default Jobs; 