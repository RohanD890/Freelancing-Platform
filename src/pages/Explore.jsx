import React from 'react';
import {
  Box,
  Container,
  Heading,
  Text,
  Button,
  Flex,
  HStack,
  Avatar,
  useBreakpointValue,
  Icon,
  InputGroup,
  Input,
  InputRightElement,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  IconButton,
  Spacer,
  Link as ChakraLink,
  MenuDivider,
  Popover,
  PopoverTrigger,
  PopoverContent,
  VStack,
} from '@chakra-ui/react';
import { FaRegLightbulb, FaRegUser, FaArrowRight, FaBell, FaEnvelope, FaHeart, FaUserCircle, FaShoppingBag } from 'react-icons/fa';
import { SearchIcon } from '@chakra-ui/icons';
import { Link as RouterLink } from 'react-router-dom';

const CATEGORY_LINKS = [
  {
    name: 'Graphics & Design',
    services: ['Logo Design', 'Branding', 'Illustration', 'Business Cards', 'Photoshop Editing'],
  },
  {
    name: 'Programming & Tech',
    services: ['Web Development', 'Mobile Apps', 'WordPress', 'Game Development', 'E-Commerce'],
  },
  {
    name: 'Digital Marketing',
    services: ['SEO', 'Instagram Marketing', 'YouTube Marketing', 'Email Marketing', 'Content Marketing'],
  },
  {
    name: 'Video & Animation',
    services: ['Video Editing', 'Animation', 'Whiteboard Videos', 'Short Video Ads', 'Logo Animation'],
  },
  {
    name: 'Writing & Translation',
    services: ['Articles & Blog Posts', 'Translation', 'Proofreading', 'Technical Writing', 'Creative Writing'],
  },
  {
    name: 'Music & Audio',
    services: ['Voice Over', 'Mixing & Mastering', 'Podcast Editing', 'Music Production', 'Jingles'],
  },
  {
    name: 'Business',
    services: ['Virtual Assistant', 'Data Entry', 'Market Research', 'Business Plans', 'Brand Naming'],
  },
  {
    name: 'Finance',
    services: ['Accounting', 'Bookkeeping', 'Financial Consulting', 'Tax Preparation', 'Payroll Services'],
  },
  {
    name: 'AI Services',
    services: ['AI Chatbots', 'AI Content Creation', 'AI Art Generation', 'Machine Learning', 'Data Analysis'],
  },
  {
    name: 'Personal Growth',
    services: ['Life Coaching', 'Fitness Lessons', 'Career Counseling', 'Meditation', 'Language Lessons'],
  },
];

const RECOMMENDATIONS = [
  {
    id: 1,
    title: 'Suite of Financial and Payment Products',
    user: 'Elizabeth Space',
    avatar: 'https://bit.ly/dan-abramov',
    desc: 'I will do fintech UI UX, fintech webapp, fintech finance UX...',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: 2,
    title: 'Crypto Wallet App, Fintech App',
    user: 'Tech Peak',
    avatar: 'https://bit.ly/sage-adebayo',
    desc: 'I will do crypto wallet app, fintech app, blockchain, trading app...',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: 3,
    title: 'Wallet App Dashboard UI',
    user: 'Jessika S',
    avatar: 'https://bit.ly/prosper-baba',
    desc: 'I will design wallet app dashboard UI UX and fintech app and...',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: 4,
    title: 'Mobile App Development',
    user: 'Rico O',
    avatar: 'https://bit.ly/kent-c-dodds',
    desc: 'I will do mobile app development, flutter app fintech app neo...',
    image: 'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&q=80&w=400',
  },
];

const Explore = () => {
  return (
    <Box bg="#f7f7f7" minH="100vh" pb={10}>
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
              {/* Minimal working menu for debugging */}
              <Menu>
                <MenuButton as={Avatar} size="sm" name="User" src="https://bit.ly/broken-link" cursor="pointer" />
                <MenuList>
                  <MenuItem>Test 1</MenuItem>
                  <MenuItem>Test 2</MenuItem>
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
              <Popover trigger="hover" placement="bottom-start" key={cat.name}>
                <PopoverTrigger>
                  <ChakraLink
                    as={RouterLink}
                    to="#"
                    color="#404145"
                    fontWeight="medium"
                    fontSize="sm"
                    whiteSpace="nowrap"
                    _hover={{ color: '#1dbf73', textDecoration: 'underline' }}
                    transition="color 0.2s"
                  >
                    {cat.name}
                  </ChakraLink>
                </PopoverTrigger>
                <PopoverContent minW="180px" p={2} borderRadius="md" boxShadow="md">
                  <VStack align="start" spacing={1}>
                    {cat.services.map(service => (
                      <ChakraLink key={service} as={RouterLink} to="#" fontSize="sm" color="#404145" _hover={{ color: '#1dbf73' }}>
                        {service}
                      </ChakraLink>
                    ))}
                  </VStack>
                </PopoverContent>
              </Popover>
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
        <Container maxW="container.xl" position="relative" zIndex={1}>
          <Heading color="white" size={{ base: 'lg', md: '2xl' }} mb={4} fontWeight="bold">
            Explore Freelance Talent
          </Heading>
          <Text fontSize="lg" color="whiteAlpha.800" mb={8}>
            Discover top freelancers and services for your next project
          </Text>
        </Container>
      </Box>

      {/* Main Content Section (example) */}
      <Box py={12}>
        <Container maxW="container.xl">
          {/* Example: White card for content */}
          <Box bg="white" borderRadius="lg" boxShadow="md" p={8}>
            <Heading size="md" mb={4}>Featured Freelancers</Heading>
            <Text color="gray.600">(Add your featured freelancers or services here...)</Text>
          </Box>
        </Container>
      </Box>
    </Box>
  );
};

export default Explore; 