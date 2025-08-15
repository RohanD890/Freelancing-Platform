import React, { useEffect, useState } from 'react';
import {
  Box,
  Container,
  Grid,
  VStack,
  HStack,
  Heading,
  Text,
  Image,
  Badge,
  Button,
  Input,
  Select,
  InputGroup,
  InputLeftElement,
  Divider,
  Avatar,
  Flex,
  useColorModeValue,
  Spacer,
  IconButton,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  MenuDivider,
  Link as ChakraLink,
  Icon,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  useDisclosure,
  FormControl,
  FormLabel,
  useToast,
  Spinner,
} from '@chakra-ui/react';
import { SearchIcon, StarIcon } from '@chakra-ui/icons';
import { Link as RouterLink } from 'react-router-dom';
import { FaBell, FaEnvelope, FaHeart, FaShoppingBag, FaRegLightbulb, FaRegUser, FaArrowRight } from 'react-icons/fa';
import { collection, getDocs, addDoc, onSnapshot, doc, setDoc } from 'firebase/firestore';
import { db } from '../../firebase';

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

const categories = [
  'Graphics & Design',
  'Digital Marketing',
  'Writing & Translation',
  'Programming & Tech',
  'Video & Animation',
  'Music & Audio',
  'Photography',
  'Translation',
];

const GigListings = () => {
  const [gigs, setGigs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('');
  const [priceRange, setPriceRange] = useState('');
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [form, setForm] = useState({ category: '', keywords: '', price: '', deliveryTime: '' });
  const [generated, setGenerated] = useState(null);
  const [step, setStep] = useState(1);
  const toast = useToast();

  const cardBg = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.700');

  // Create a simpler function to fetch gigs
  const fetchGigs = async () => {
    setLoading(true);
    try {
      const querySnapshot = await getDocs(collection(db, 'gigs'));
      
      const gigsData = querySnapshot.docs.map(doc => {
        const data = doc.data();
        // Ensure we have all required fields with defaults
        return {
          id: doc.id,
          ...data,
          title: data.title || 'Untitled Gig',
          description: data.description || 'No description provided',
          price: Number(data.price) || 0,
          category: data.category || 'Uncategorized',
          image: data.image || (data.images && data.images.length > 0 ? data.images[0] : 'https://via.placeholder.com/300'),
          images: Array.isArray(data.images) ? data.images : [],
          tags: Array.isArray(data.tags) ? data.tags : ['freelance'],
          seller: data.seller || {
            name: 'Anonymous',
            avatar: 'https://bit.ly/broken-link',
            level: 'New Seller'
          },
          rating: data.rating || 5.0,
          reviews: data.reviews || 0,
          deliveryTime: data.deliveryTime || 3
        };
      });
      
      // Sort by newest first (if createdAt exists)
      gigsData.sort((a, b) => {
        if (a.createdAt && b.createdAt) {
          // Handle both Date objects and timestamps
          const dateA = a.createdAt instanceof Date ? a.createdAt : 
                       (typeof a.createdAt === 'string' ? new Date(a.createdAt) : 
                       (a.createdAt?.toDate ? a.createdAt.toDate() : new Date()));
          
          const dateB = b.createdAt instanceof Date ? b.createdAt : 
                       (typeof b.createdAt === 'string' ? new Date(b.createdAt) : 
                       (b.createdAt?.toDate ? b.createdAt.toDate() : new Date()));
          
          return dateB - dateA;
        }
        return 0;
      });
      
      setGigs(gigsData);
    } catch (error) {
      console.error('Error fetching gigs:', error);
      toast({ 
        title: 'Error fetching gigs', 
        description: error.message || 'Could not load gigs',
        status: 'error',
        duration: 3000,
        isClosable: true
      });
    } finally {
      setLoading(false);
    }
  };

  // Fetch gigs on component mount
  useEffect(() => {
    fetchGigs();
  }, []);
  
  // Refresh when modal closes
  useEffect(() => {
    if (!isOpen) {
      fetchGigs();
    }
  }, [isOpen]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  const handleGenerate = (e) => {
    e.preventDefault();
    
    // Validate required fields
    if (!form.category || !form.keywords) {
      toast({
        title: 'Missing Information',
        description: 'Please provide at least category and keywords',
        status: 'warning',
        duration: 3000,
        isClosable: true,
      });
      return;
    }
    
    // Create a basic gig template with user input
    const gig = {
      title: `I will ${form.keywords || 'create amazing content'} in ${form.category || 'any category'}`,
      description: `I will provide professional ${form.keywords || 'services'} in ${form.category || 'this field'} with quick turnaround and high quality results.`,
      price: Number(form.price) || 50,
      deliveryTime: Number(form.deliveryTime) || 3,
      image: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=500&h=350',
      images: ['https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=500&h=350'],
      category: form.category,
      tags: form.keywords ? form.keywords.split(',').map(k => k.trim()) : ['freelance'],
      userId: 'anonymous', // Will be updated on confirm if user is logged in
      createdAt: new Date(),
      status: 'active',
      seller: {
        name: 'You',
        avatar: 'https://bit.ly/broken-link',
        level: 'New Seller',
      },
      rating: 5.0,
      reviews: 0
    };
    
    setGenerated(gig);
    setStep(2);
  };
  const handleConfirm = async () => {
    try {
      setLoading(true);
      
      // Use a sample image URL
      const sampleImageUrl = 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=500&h=350';
      
      // Prepare gig data with proper data types
      const gigData = {
        title: `I will provide ${form.category} services`,
        description: `Professional ${form.category.toLowerCase()} services with fast delivery.`,
        price: Number(form.price),
        category: form.category,
        createdAt: new Date(),
        userId: 'generated', // Mark as generated
        image: sampleImageUrl, // Add a single image field
        images: [sampleImageUrl], // Keep the images array for compatibility
        seller: {
          name: 'You',
        },
        rating: 5.0,
        reviews: 0
      };
      
      // Add document to Firestore
      const docRef = await addDoc(collection(db, 'gigs'), gigData);
      
      // Update the document with its ID for easier reference
      await setDoc(doc(db, 'gigs', docRef.id), { id: docRef.id }, { merge: true });
      
      toast({
        title: 'Success',
        description: 'Gig created successfully',
        status: 'success',
        duration: 3000,
        isClosable: true,
      });
      
      // Reset and close
      setGenerated(null);
      setStep(1);
      setForm({ category: '', keywords: '', price: '', deliveryTime: '' });
      onClose();
      
      // Refresh gigs list
      fetchGigs();
    } catch (error) {
      console.error('Error creating gig:', error);
      toast({
        title: 'Error',
        description: error.message || 'Failed to create gig',
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
    }
  };

  // Filtered gigs based on search and filters
  const filteredGigs = gigs.filter(gig => {
    // Safely handle missing or undefined properties
    const title = gig.title || '';
    const description = gig.description || '';
    const gigCategory = gig.category || '';
    const price = Number(gig.price) || 0;
    
    // Match search term
    const matchesSearch = 
      !searchTerm || 
      title.toLowerCase().includes(searchTerm.toLowerCase()) || 
      description.toLowerCase().includes(searchTerm.toLowerCase());
    
    // Match category
    const matchesCategory = !category || gigCategory === category;
    
    // Match price range
    const matchesPriceRange = !priceRange || (() => {
      if (priceRange === 'under-50') return price < 50;
      if (priceRange === '50-100') return price >= 50 && price <= 100;
      if (priceRange === '100-200') return price > 100 && price <= 200;
      if (priceRange === 'over-200') return price > 200;
      return true;
    })();
    
    return matchesSearch && matchesCategory && matchesPriceRange;
  });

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

      {/* Hero Section with light background */}
      <Box
        bg="white"
        py={12}
        px={2}
        borderBottom="1px solid #eee"
        position="relative"
        overflow="hidden"
      >
        <Container maxW="container.xl" position="relative" zIndex={1}>
          <Flex justify="space-between" align="center" mb={6}>
            <Box display={{ base: 'none', md: 'block' }}>
              <svg width="90" height="90" viewBox="0 0 90 90" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="45" cy="45" r="45" fill="#1dbf73" />
                <path d="M45 20L55 60L45 50L35 60L45 20Z" fill="#fff" />
              </svg>
            </Box>
            {/* Create Gig button removed */}
          </Flex>
          <Box>
            <Heading color="#2D3748" size={{ base: 'lg', md: '2xl' }} mb={2} fontWeight="bold" fontFamily="'Poppins', 'Montserrat', sans-serif">
              Explore Gigs
            </Heading>
            <Text fontSize="lg" color="whiteAlpha.900" mb={4} fontWeight="medium">
              Find the perfect gig for your business or project
            </Text>
          </Box>
        </Container>
      </Box>

      {/* AI Gig Generator Modal */}
      <Modal isOpen={isOpen} onClose={() => { setStep(1); setGenerated(null); onClose(); }} size="lg" isCentered>
        <ModalOverlay />
        <ModalContent borderRadius="2xl" boxShadow="0 8px 48px rgba(29,191,115,0.10)">
          <ModalHeader textAlign="center" fontWeight="bold" fontSize="2xl" color="#1dbf73">
            <Flex align="center" justify="center" mb={2}>
              <Box bg="#e5f5ec" borderRadius="full" p={3} mr={2}>
                <Icon as={FaRegLightbulb} w={8} h={8} color="#1dbf73" />
              </Box>
              Create New Gig
            </Flex>
          </ModalHeader>
          <ModalBody>
            <VStack spacing={6} align="stretch">
              {/* Stepper */}
              <Flex justify="center" mb={4} gap={2}>
                <Box w={3} h={3} borderRadius="full" bg={step === 1 ? '#1dbf73' : 'gray.200'} transition="all 0.3s" />
                <Box w={3} h={3} borderRadius="full" bg={step === 2 ? '#1dbf73' : 'gray.200'} transition="all 0.3s" />
              </Flex>
              {step === 1 && (
                <form onSubmit={handleGenerate}>
                  <VStack spacing={5} align="stretch">
                    <FormControl isRequired>
                      <FormLabel fontWeight="medium" color="gray.700">Category</FormLabel>
                      <Select name="category" value={form.category} onChange={handleChange} placeholder="Select category">
                        {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                      </Select>
                    </FormControl>
                    <FormControl>
                      <FormLabel fontWeight="medium" color="gray.700">Keywords / Skills</FormLabel>
                      <Input name="keywords" value={form.keywords} onChange={handleChange} placeholder="e.g. logo design, SEO, React" />
                    </FormControl>
                    <FormControl isRequired>
                      <FormLabel fontWeight="medium" color="gray.700">Starting Price ($)</FormLabel>
                      <Input name="price" type="number" value={form.price} onChange={handleChange} min={5} placeholder="e.g. 50" />
                    </FormControl>
                    <FormControl isRequired>
                      <FormLabel fontWeight="medium" color="gray.700">Delivery Time (days)</FormLabel>
                      <Input name="deliveryTime" type="number" value={form.deliveryTime || ''} onChange={handleChange} min={1} placeholder="e.g. 3" />
                    </FormControl>
                    <Button colorScheme="green" type="submit" size="lg" bg="#1dbf73" _hover={{ bg: '#19a866' }}>
                      Create Gig
                    </Button>
                  </VStack>
                </form>
              )}
              {step === 2 && generated && (
                <Box bg="gray.50" p={6} borderRadius="xl" boxShadow="md" mt={2} textAlign="center">
                  <Image src={generated.image} alt="Gig" borderRadius="md" mb={3} mx="auto" maxH="180px" />
                  <Heading fontSize="xl" color="#1dbf73" mb={2}>{generated.title}</Heading>
                  <Text color="gray.600" mb={2}>{generated.description}</Text>
                  <Text color="green.500" fontWeight="bold" fontSize="2xl">${generated.price}</Text>
                  <Text color="gray.500" fontSize="sm" mb={2}>{generated.deliveryTime} days delivery</Text>
                  <Flex justify="center" gap={2} mt={2} mb={2}>
                    {generated.tags && generated.tags.map((tag, idx) => (
                      <Box key={idx} px={3} py={1} bg="#e5f5ec" color="#1dbf73" borderRadius="full" fontSize="sm" fontWeight="medium">{tag}</Box>
                    ))}
                  </Flex>
                </Box>
              )}
            </VStack>
          </ModalBody>
          <ModalFooter>
            {step === 2 && generated ? (
              <>
                <Button colorScheme="green" mr={3} onClick={handleConfirm} size="lg" bg="#1dbf73" _hover={{ bg: '#19a866' }}>
                  Confirm & Add
                </Button>
                <Button variant="ghost" onClick={() => setStep(1)} size="lg">Back</Button>
              </>
            ) : (
              <Button variant="ghost" onClick={() => { setStep(1); setGenerated(null); onClose(); }} size="lg">Cancel</Button>
            )}
          </ModalFooter>
        </ModalContent>
      </Modal>

      {/* Main Gigs Section */}
      <Box py={8}>
        <Container maxW="container.xl">
          <VStack spacing={8} align="stretch">
            {/* Search and Filters */}
            <Box bg={cardBg} p={6} borderRadius="lg" borderWidth={1} borderColor={borderColor}>
              <VStack spacing={4}>
                <InputGroup>
                  <InputLeftElement pointerEvents="none">
                    <SearchIcon color="gray.400" />
                  </InputLeftElement>
                  <Input
                    placeholder="Search for services..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </InputGroup>
                <HStack spacing={4} width="full">
                  <Select
                    placeholder="Category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                  >
                    <option value="Graphics & Design">Graphics & Design</option>
                    <option value="Programming & Tech">Programming & Tech</option>
                    <option value="Digital Marketing">Digital Marketing</option>
                    <option value="Writing & Translation">Writing & Translation</option>
                  </Select>
                  <Select
                    placeholder="Price Range"
                    value={priceRange}
                    onChange={(e) => setPriceRange(e.target.value)}
                  >
                    <option value="under-50">Under $50</option>
                    <option value="50-100">$50 - $100</option>
                    <option value="100-200">$100 - $200</option>
                    <option value="over-200">Over $200</option>
                  </Select>
                </HStack>
              </VStack>
            </Box>

            {/* Gigs Grid */}
            {loading ? (
              <Spinner size="xl" />
            ) : (
              <Grid templateColumns={{ base: '1fr', md: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' }} gap={6}>
                {filteredGigs.map((gig) => (
                  <Box
                    key={gig.id}
                    bg={cardBg}
                    borderRadius="lg"
                    overflow="hidden"
                    borderWidth={1}
                    borderColor={borderColor}
                    _hover={{ transform: 'translateY(-4px)', shadow: 'lg' }}
                    transition="all 0.2s"
                  >
                    <Image
                      src={gig.image}
                      alt={gig.title}
                      height="200px"
                      width="100%"
                      objectFit="cover"
                    />
                    <VStack p={4} spacing={4} align="stretch">
                      <HStack>
                        <Avatar size="sm" name={gig.seller?.name} src={gig.seller?.avatar} />
                        <Box>
                          <Text fontWeight="bold" fontSize="sm">{gig.seller?.name || 'Seller'}</Text>
                          <Text fontSize="xs" color="gray.500">{gig.seller?.level}</Text>
                        </Box>
                      </HStack>
                      
                      <RouterLink to={`/gigs/${gig.id}`}>
                        <Text fontWeight="bold" noOfLines={2} mb={2}>
                          {gig.title}
                        </Text>
                      </RouterLink>

                      <HStack>
                        <StarIcon color="yellow.400" />
                        <Text fontWeight="bold">{gig.rating || '5.0'}</Text>
                        <Text color="gray.500">({gig.reviews || 0})</Text>
                      </HStack>

                      <Divider />

                      <Flex justify="space-between" align="center">
                        <HStack spacing={2}>
                          {gig.tags.slice(0, 2).map((tag, index) => (
                            <Badge key={index} colorScheme="blue" variant="subtle">
                              {tag}
                            </Badge>
                          ))}
                        </HStack>
                        <Text color="gray.500" fontSize="sm">
                          {gig.deliveryTime} days delivery
                        </Text>
                      </Flex>

                      <Flex justify="space-between" align="center" mt={2}>
                        <Text fontSize="xs" color="gray.500">Starting at</Text>
                        <Text fontSize="xl" fontWeight="bold" color="green.500">
                          ${gig.price}
                        </Text>
                      </Flex>

                      <Button
                        as={RouterLink}
                        to={`/gigs/${gig.id}`}
                        colorScheme="purple"
                        width="full"
                      >
                        View Details
                      </Button>
                    </VStack>
                  </Box>
                ))}
              </Grid>
            )}

            {filteredGigs.length === 0 && (
              <Box textAlign="center" py={10}>
                <Text fontSize="lg" color="gray.600">
                  No gigs found matching your criteria
                </Text>
              </Box>
            )}
          </VStack>
        </Container>
      </Box>
    </Box>
  );
};

export default GigListings; 