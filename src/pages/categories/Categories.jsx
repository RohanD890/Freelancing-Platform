import React from 'react';
import {
  Box,
  Container,
  Grid,
  Heading,
  Text,
  VStack,
  Icon,
  LinkBox,
  LinkOverlay,
  Flex,
  HStack,
  Avatar,
  Spacer,
  IconButton,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  MenuDivider,
  Link as ChakraLink,
  Button,
  Popover,
  PopoverTrigger,
  PopoverContent,
} from '@chakra-ui/react';
import { Link as RouterLink } from 'react-router-dom';
import {
  FaCode,
  FaPalette,
  FaChartLine,
  FaPenFancy,
  FaCamera,
  FaMusic,
  FaLanguage,
  FaVideo,
  FaBell,
  FaEnvelope,
  FaHeart,
  FaShoppingBag,
  FaRegLightbulb,
  FaRegUser,
  FaArrowRight,
} from 'react-icons/fa';

const categories = [
  {
    id: 1,
    name: 'Graphics & Design',
    icon: FaPalette,
    description: 'Logo design, brand style guides, illustrations',
    slug: 'graphics-design',
  },
  {
    id: 2,
    name: 'Digital Marketing',
    icon: FaChartLine,
    description: 'Social media, SEO, content marketing',
    slug: 'digital-marketing',
  },
  {
    id: 3,
    name: 'Writing & Translation',
    icon: FaPenFancy,
    description: 'Articles, blog posts, translations',
    slug: 'writing-translation',
  },
  {
    id: 4,
    name: 'Programming & Tech',
    icon: FaCode,
    description: 'Web development, mobile apps, databases',
    slug: 'programming-tech',
  },
  {
    id: 5,
    name: 'Video & Animation',
    icon: FaVideo,
    description: 'Video editing, animation, motion graphics',
    slug: 'video-animation',
  },
  {
    id: 6,
    name: 'Music & Audio',
    icon: FaMusic,
    description: 'Voice over, mixing, sound effects',
    slug: 'music-audio',
  },
  {
    id: 7,
    name: 'Photography',
    icon: FaCamera,
    description: 'Product, portrait, event photography',
    slug: 'photography',
  },
  {
    id: 8,
    name: 'Translation',
    icon: FaLanguage,
    description: 'Document translation, localization',
    slug: 'translation',
  },
];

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

const Categories = () => {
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
              <Popover trigger="hover" placement="bottom-start" key={cat.name}>
                <PopoverTrigger>
                  <ChakraLink
                    as={RouterLink}
                    to={`/categories/${cat.name.toLowerCase().replace(/\s+&\s+|\s+/g, '-')}`}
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
                      <ChakraLink 
                        key={service} 
                        as={RouterLink} 
                        to={`/categories/${cat.name.toLowerCase().replace(/\s+&\s+|\s+/g, '-')}?service=${service.toLowerCase().replace(/\s+/g, '-')}`} 
                        fontSize="sm" 
                        color="#404145" 
                        _hover={{ color: '#1dbf73' }}
                      >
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
            Explore Categories
          </Heading>
          <Text fontSize="lg" color="whiteAlpha.800" mb={8}>
            Find the perfect service for your business
          </Text>
        </Container>
      </Box>

      {/* Main Categories Grid Section */}
      <Box py={12} bg="#f7f7f7">
        <Container maxW="container.xl">
          <VStack spacing={8} align="stretch">
            <Grid
              templateColumns={{
                base: '1fr',
                md: 'repeat(2, 1fr)',
                lg: 'repeat(3, 1fr)',
                xl: 'repeat(4, 1fr)',
              }}
              gap={6}
            >
              {categories.map((category) => (
                <LinkBox
                  key={category.id}
                  as="article"
                  p={6}
                  borderRadius="lg"
                  bg="white"
                  boxShadow="md"
                  _hover={{
                    transform: 'translateY(-4px)',
                    boxShadow: 'lg',
                    borderColor: 'blue.400',
                    bg: 'blue.50',
                  }}
                  transition="all 0.2s"
                  borderWidth={1}
                >
                  <VStack spacing={4} align="center">
                    <Icon
                      as={category.icon}
                      boxSize={10}
                      color="blue.500"
                    />
                    <LinkOverlay
                      as={RouterLink}
                      to={`/categories/${category.slug}`}
                    >
                      <Heading size="md" textAlign="center">
                        {category.name}
                      </Heading>
                    </LinkOverlay>
                    <Text
                      color="gray.600"
                      fontSize="sm"
                      textAlign="center"
                      noOfLines={2}
                    >
                      {category.description}
                    </Text>
                  </VStack>
                </LinkBox>
              ))}
            </Grid>
          </VStack>
        </Container>
      </Box>
    </Box>
  );
};

export default Categories; 