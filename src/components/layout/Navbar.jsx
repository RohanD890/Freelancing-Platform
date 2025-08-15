import React, { useState } from 'react';
import {
  Box,
  Flex,
  Text,
  IconButton,
  Button,
  Stack,
  Collapse,
  Icon,
  Link,
  Popover,
  PopoverTrigger,
  PopoverContent,
  useColorModeValue,
  useBreakpointValue,
  useDisclosure,
  Avatar,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  MenuDivider,
  useColorMode,
  InputGroup,
  Input,
  InputRightElement,
  useToast,
  Grid,
  SimpleGrid,
  VStack,
  HStack,
  Heading,
} from '@chakra-ui/react';
import {
  HamburgerIcon,
  CloseIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  MoonIcon,
  SunIcon,
  SearchIcon,
  AddIcon,
} from '@chakra-ui/icons';
import { 
  FaUser, 
  FaBriefcase, 
  FaLaptopCode, 
  FaPalette, 
  FaCode, 
  FaChartLine, 
  FaPenFancy, 
  FaCamera, 
  FaMusic, 
  FaLanguage, 
  FaVideo,
  FaChartPie,
  FaRobot,
  FaHeartbeat,
  FaListUl
} from 'react-icons/fa';

import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { useAuthState } from 'react-firebase-hooks/auth';
import { useAuth } from '../../contexts/AuthContext';
import { auth } from '../../firebase';
import { useDispatch } from 'react-redux';

const NAV_ITEMS = [
  {
    label: 'Find Work',
    children: [
      {
        label: 'Job Board',
        subLabel: 'Find jobs with advanced features',
        href: '/job-board',
      },
      {
        label: 'Browse Jobs',
        subLabel: 'Find your next gig',
        href: '/job-page',
      },
      {
        label: 'Saved Jobs',
        subLabel: 'View your saved opportunities',
        href: '/saved-jobs',
      },
    ],
  },
  {
    label: 'Find Talent',
    children: [
      {
        label: 'Browse Freelancers',
        subLabel: 'Find skilled professionals',
        href: '/freelancers',
      },
      {
        label: 'Post a Job',
        subLabel: 'Create a new job listing',
        href: '/job-page',
      },
    ],
  },
  {
    label: 'Hire Talent',
    href: '/talent',
    children: [
      {
        label: 'Post a Job',
        subLabel: 'Find the perfect freelancer',
        href: '/job-page',
      },
      {
        label: 'Browse Talent',
        subLabel: 'Find skilled professionals',
        href: '/talent',
      },
    ],
  },
  {
    label: 'Resources',
    href: '#',
    children: [
      {
        label: 'Help Center',
        subLabel: 'Get support and answers',
        href: '/help',
      },
      {
        label: 'Blog',
        subLabel: 'Latest news and updates',
        href: '/blog',
      },
    ],
  },
];

// DesktopSubNav component
const DesktopSubNav = ({ label, href, subLabel }) => {
  return (
    <Link
      as={RouterLink}
      to={href}
      role={'group'}
      display={'block'}
      p={2}
      rounded={'md'}
      _hover={{ bg: useColorModeValue('green.50', 'gray.900') }}
    >
      <Stack direction={'row'} align={'center'}>
        <Box>
          <Text
            transition={'all .3s ease'}
            _groupHover={{ color: 'green.400' }}
            fontWeight={500}
          >
            {label}
          </Text>
          <Text fontSize={'sm'}>{subLabel}</Text>
        </Box>
        <Flex
          transition={'all .3s ease'}
          transform={'translateX(-10px)'}
          opacity={0}
          _groupHover={{ opacity: '100%', transform: 'translateX(0)' }}
          justify={'flex-end'}
          align={'center'}
          flex={1}
        >
          <Icon color={'green.400'} w={5} h={5} as={ChevronRightIcon} />
        </Flex>
      </Stack>
    </Link>
  );
};

// DesktopNav component
const DesktopNav = () => {
  return (
    <Stack direction={'row'} spacing={4}>
      {NAV_ITEMS.map((navItem) => (
        <Box key={navItem.label}>
          <Popover trigger={'hover'} placement={'bottom-start'}>
            <PopoverTrigger>
              <Link
                p={2}
                href={navItem.href ?? '#'}
                fontSize={'sm'}
                fontWeight={500}
                color={useColorModeValue('gray.600', 'gray.200')}
                _hover={{
                  textDecoration: 'none',
                  color: useColorModeValue('gray.800', 'white'),
                }}
              >
                {navItem.label}
              </Link>
            </PopoverTrigger>

            {navItem.children && (
              <PopoverContent
                border={0}
                boxShadow={'xl'}
                bg={useColorModeValue('white', 'gray.800')}
                p={4}
                rounded={'xl'}
                minW={'sm'}
              >
                <Stack>
                  {navItem.children.map((child) => (
                    <DesktopSubNav key={child.label} {...child} />
                  ))}
                </Stack>
              </PopoverContent>
            )}
          </Popover>
        </Box>
      ))}
    </Stack>
  );
};

// MobileNavItem component
const MobileNavItem = ({ label, children, href, handleProtectedLink, user, loading }) => {
  const { isOpen, onToggle } = useDisclosure();
  const navigate = useNavigate();

  const handleClick = (e) => {
    if (children) {
      onToggle();
    } else if (href) {
      // For protected routes, check authentication
      if (!user && !loading && (href.startsWith('/jobs') || href.startsWith('/dashboard'))) {
        e.preventDefault();
        handleProtectedLink(e, href);
      } else {
        navigate(href);
      }
    }
  };

  return (
    <Stack spacing={4} onClick={handleClick}>
      <Flex
        py={2}
        justify={'space-between'}
        align={'center'}
        _hover={{
          textDecoration: 'none',
        }}
      >
        <Text
          fontWeight={600}
          color={useColorModeValue('gray.600', 'gray.200')}
        >
          {label}
        </Text>
        {children && (
          <Icon
            as={ChevronDownIcon}
            transition={'all .25s ease-in-out'}
            transform={isOpen ? 'rotate(180deg)' : ''}
            w={6}
            h={6}
          />
        )}
      </Flex>

      <Collapse in={isOpen} animateOpacity style={{ marginTop: '0!important' }}>
        <Stack
          mt={2}
          pl={4}
          borderLeft={1}
          borderStyle={'solid'}
          borderColor={useColorModeValue('gray.200', 'gray.700')}
          align={'start'}
        >
          {children &&
            children.map((child) => (
              <Link 
                key={child.label} 
                py={2} 
                onClick={(e) => handleProtectedLink(e, child.href)}
                color={useColorModeValue('gray.600', 'gray.200')}
                _hover={{
                  color: useColorModeValue('gray.800', 'white'),
                  textDecoration: 'none'
                }}
              >
                {child.label}
              </Link>
            ))}
        </Stack>
      </Collapse>
    </Stack>
  );
};

// MobileNav component
const MobileNav = ({ user, loading, openAuthPopup }) => {
  const { signOut } = useAuth();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { isOpen, onToggle } = useDisclosure();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      dispatch({
        type: 'auth/logout',
      });
      
      // Clear any user-related state in Redux
      // dispatch(clearUserData());
      
      // Redirect to home page after logout
      navigate('/');
      
      // Could display a toast notification
      // toast({
      //   title: 'Logged out',
      //   description: 'You have been successfully logged out.',
      //   status: 'success',
      //   duration: 3000,
      //   isClosable: true,
      // });
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  // Handler for protected navigation links in mobile view
  const handleProtectedLink = (e, path) => {
    e.preventDefault();
    
    // Allow registration/signup and login routes without authentication
    if (path.includes('/register') || path.includes('role=') || path.includes('/login')) {
      navigate(path);
      return;
    }
    
    if (!user && !loading) {
      openAuthPopup();
    } else if (user) {
      navigate(path);
    }
  };

  return (
    <Box
      bg={useColorModeValue('white', 'gray.800')}
      p={4}
      display={{ md: 'none' }}
    >
      <Stack as={'nav'} spacing={4}>
        <Link
          as={RouterLink}
          to="/"
          py={2}
          fontWeight="medium"
          color="gray.600"
          _hover={{
            textDecoration: 'none',
            color: '#1dbf73',
          }}
        >
          Home
        </Link>

        <Link
          as={RouterLink}
          to="/gigs"
          py={2}
          fontWeight="medium"
          color="gray.600"
          _hover={{
            textDecoration: 'none',
            color: '#1dbf73',
          }}
        >
          Gigs
        </Link>

        {NAV_ITEMS.map((navItem) => (
          <MobileNavItem
            key={navItem.label}
            {...navItem}
            handleProtectedLink={handleProtectedLink}
            user={user}
            loading={loading}
          />
        ))}

        {/* Categories Dropdown for Mobile */}
        <Box>
          <Flex
            py={2}
            as={Button}
            variant="ghost"
            fontWeight="medium"
            justify={'space-between'}
            align={'center'}
            color="gray.600"
            _hover={{
              textDecoration: 'none',
              color: '#1dbf73',
              bg: 'gray.50'
            }}
            onClick={onToggle}
            cursor="pointer"
            width="100%"
            textAlign="left"
            borderRadius="md"
            leftIcon={<FaListUl />}
          >
            <Text>Categories</Text>
            <Icon
              as={ChevronDownIcon}
              transition={'all .25s ease-in-out'}
              transform={isOpen ? 'rotate(180deg)' : ''}
              w={6}
              h={6}
            />
          </Flex>
          <Collapse in={isOpen} animateOpacity style={{ marginTop: '0!important' }}>
            <Stack
              mt={2}
              pl={4}
              borderLeft={1}
              borderStyle={'solid'}
              borderColor={useColorModeValue('gray.200', 'gray.700')}
              align={'start'}
              spacing={3}
              pb={2}
            >
              {/* Design Group */}
              <Box>
                <Flex align="center" mb={1}>
                  <Icon as={FaPalette} color="#1dbf73" mr={2} size="sm" />
                  <Text fontWeight="500" fontSize="sm">Design & Creative</Text>
                </Flex>
                <VStack align="start" spacing={1} pl={6} mt={1}>
                  <Link as={RouterLink} to="/categories/graphics-design" fontSize="xs" _hover={{ color: '#1dbf73' }}>Graphics & Design</Link>
                  <Link as={RouterLink} to="/categories/video-animation" fontSize="xs" _hover={{ color: '#1dbf73' }}>Video & Animation</Link>
                </VStack>
              </Box>
              
              {/* Tech Group */}
              <Box>
                <Flex align="center" mb={1}>
                  <Icon as={FaCode} color="#1dbf73" mr={2} size="sm" />
                  <Text fontWeight="500" fontSize="sm">Digital Services</Text>
                </Flex>
                <VStack align="start" spacing={1} pl={6} mt={1}>
                  <Link as={RouterLink} to="/categories/programming-tech" fontSize="xs" _hover={{ color: '#1dbf73' }}>Programming & Tech</Link>
                  <Link as={RouterLink} to="/categories/digital-marketing" fontSize="xs" _hover={{ color: '#1dbf73' }}>Digital Marketing</Link>
                  <Link as={RouterLink} to="/categories/ai-services" fontSize="xs" _hover={{ color: '#1dbf73' }}>AI Services</Link>
                </VStack>
              </Box>
              
              {/* Writing Group */}
              <Box>
                <Flex align="center" mb={1}>
                  <Icon as={FaPenFancy} color="#1dbf73" mr={2} size="sm" />
                  <Text fontWeight="500" fontSize="sm">Writing & Business</Text>
                </Flex>
                <VStack align="start" spacing={1} pl={6} mt={1}>
                  <Link as={RouterLink} to="/categories/writing-translation" fontSize="xs" _hover={{ color: '#1dbf73' }}>Writing & Translation</Link>
                  <Link as={RouterLink} to="/categories/business" fontSize="xs" _hover={{ color: '#1dbf73' }}>Business</Link>
                </VStack>
              </Box>
              
              {/* Media Group */}
              <Box>
                <Flex align="center" mb={1}>
                  <Icon as={FaCamera} color="#1dbf73" mr={2} size="sm" />
                  <Text fontWeight="500" fontSize="sm">Media & Specialized</Text>
                </Flex>
                <VStack align="start" spacing={1} pl={6} mt={1}>
                  <Link as={RouterLink} to="/categories/photography" fontSize="xs" _hover={{ color: '#1dbf73' }}>Photography</Link>
                  <Link as={RouterLink} to="/categories/music-audio" fontSize="xs" _hover={{ color: '#1dbf73' }}>Music & Audio</Link>
                </VStack>
              </Box>
              
              <Link 
                as={RouterLink} 
                to="/categories" 
                fontSize="sm" 
                fontWeight="bold" 
                color="#1dbf73" 
                py={1} 
                mt={1} 
                _hover={{ textDecoration: 'underline' }}
              >
                View All Categories →
              </Link>
            </Stack>
          </Collapse>
        </Box>

        {/* Mobile Auth Buttons */}
        {!user ? (
          <Flex direction="column" gap={3} mt={3}>
            <Button
              as={RouterLink}
              to="/login"
              size="md"
              variant="outline"
              colorScheme="green"
              borderRadius="md"
              fontWeight="medium"
              w="full"
            >
              Login
            </Button>
            <Button
              as={RouterLink}
              to="/register?role=client"
              size="md"
              colorScheme="blue"
              borderRadius="md"
              fontWeight="bold"
              w="full"
              leftIcon={<FaBriefcase />}
            >
              Sign Up as Client
            </Button>
            <Button
              as={RouterLink}
              to="/register?role=freelancer"
              size="md"
              colorScheme="green"
              borderRadius="md"
              fontWeight="bold"
              w="full"
              leftIcon={<FaLaptopCode />}
            >
              Sign Up as Freelancer
            </Button>
          </Flex>
        ) : (
          <Flex direction="column" gap={3} mt={3}>
            <Button
              onClick={(e) => handleProtectedLink(e, '/dashboard')}
              size="md"
              variant="outline"
              colorScheme="green"
              borderRadius="md"
              fontWeight="medium"
              w="full"
              leftIcon={<Icon as={FaUser} />}
            >
              Dashboard
            </Button>
            <Button
              onClick={handleLogout}
              size="md"
              colorScheme="red"
              variant="outline"
              borderRadius="md"
              fontWeight="medium"
              w="full"
            >
              Logout
            </Button>
          </Flex>
        )}
      </Stack>
    </Box>
  );
};

// Main Navbar component
const Navbar = () => {
  const { isOpen: isMenuOpen, onToggle: onMenuToggle } = useDisclosure();
  const [user, loading] = useAuthState(auth);
  const { openAuthPopup } = useAuth();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { colorMode, toggleColorMode } = useColorMode();
  const [searchQuery, setSearchQuery] = useState('');
  const toast = useToast();

  const handleLogout = async () => {
    try {
      await auth.signOut();
      navigate('/');
      toast({
        title: 'Logged out',
        description: 'You have been successfully logged out',
        status: 'success',
        duration: 3000,
        isClosable: true,
      });
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to log out',
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
    }
  };

  // Handler for protected navigation links
  const handleProtectedLink = (e, path) => {
    // Check if path is for registration/signup or login routes, which should never be protected
    if (path.includes('/register') || path.includes('role=') || path.includes('/login')) {
      navigate(path);
      return true;
    }
    
    // For other routes, check authentication
    if (!user && !loading) {
      e.preventDefault();
      openAuthPopup();
      return false;
    } else {
      navigate(path);
      return true;
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <Box
      px={4}
      position="sticky"
      top={0}
      zIndex={1000}
      bg="white"
      boxShadow="sm"
      borderBottom="1px solid #e5e5e5"
      width="100%"
    >
      <Flex 
        h={16} 
        alignItems="center" 
        justifyContent="space-between" 
        maxW="1400px" 
        mx="auto"
        px={2}
      >
        {/* Logo */}
        <Box minW="180px" mr={4}>
          <Text
            as={RouterLink}
            to="/"
            fontFamily="heading"
            fontSize="2xl"
            fontWeight="bold"
            color="#1dbf73"
            letterSpacing="-1px"
            _hover={{ textDecoration: 'none', color: '#13a463' }}
          >
            fiine <span style={{ color: '#404145' }}>lancing</span>
          </Text>
        </Box>

        {/* Center Search Bar */}
        <Flex
          flex={1}
          justifyContent="center"
          alignItems="center"
          mx={4}
          display={{ base: 'none', md: 'flex' }}
        >
          <form onSubmit={handleSearch} style={{ width: '100%', maxWidth: '600px' }}>
            <InputGroup size="md">
              <Input
                placeholder="Search for services..."
                borderRadius="full"
                borderColor="gray.300"
                _focus={{ borderColor: '#1dbf73', boxShadow: '0 0 0 1px #1dbf73' }}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <InputRightElement width="4.5rem">
                <Button
                  h="1.75rem"
                  size="sm"
                  colorScheme="green"
                  type="submit"
                  borderRadius="full"
                  mr={1}
                >
                  <SearchIcon />
                </Button>
              </InputRightElement>
            </InputGroup>
          </form>
        </Flex>

        <Flex alignItems="center" justifyContent="flex-end" minW="180px">
          {/* Mobile Toggle Button */}
          <IconButton
            display={{ base: 'flex', md: 'none' }}
            onClick={onMenuToggle}
            icon={
              isMenuOpen ? <CloseIcon w={3} h={3} /> : <HamburgerIcon w={5} h={5} />
            }
            variant="ghost"
            aria-label="Toggle Navigation"
            mr={2}
          />

          {/* Desktop Nav Links */}
          <Flex gap={3} display={{ base: 'none', md: 'flex' }} alignItems="center">
            <Text
              as={RouterLink}
              to="/"
              fontSize="sm"
              fontWeight="medium"
              color="#404145"
              cursor="pointer"
              px={2}
              py={1}
              _hover={{ color: '#1dbf73', textDecoration: 'underline' }}
              transition="color 0.2s"
            >
              Home
            </Text>
            <Text
              as={RouterLink}
              to="/gigs"
              fontSize="sm"
              fontWeight="medium"
              color="#404145"
              cursor="pointer"
              px={2}
              py={1}
              _hover={{ color: '#1dbf73', textDecoration: 'underline' }}
              transition="color 0.2s"
            >
              Gigs
            </Text>
            <Text
              as={RouterLink}
              to="/job-board"
              fontSize="sm"
              fontWeight="medium"
              color="#404145"
              cursor="pointer"
              px={2}
              py={1}
              _hover={{ color: '#1dbf73', textDecoration: 'underline' }}
              transition="color 0.2s"
            >
              Job Board
            </Text>
            
            {/* Categories Dropdown (Desktop) */}
            <Popover trigger="hover" placement="bottom-start">
              <PopoverTrigger>
                <Text
                  as="span"
                  fontSize="sm"
                  fontWeight="medium"
                  color="#404145"
                  cursor="pointer"
                  px={2}
                  py={1}
                  _hover={{ color: '#1dbf73', textDecoration: 'underline' }}
                  transition="color 0.2s"
                >
                  Categories
                </Text>
              </PopoverTrigger>
              <PopoverContent maxW="800px" p={4} borderRadius="md" boxShadow="xl" zIndex={999} border="1px solid #e0e0e0" overflowY="auto" maxH="90vh">
                <Grid templateColumns="repeat(3, 1fr)" gap={4}>
                  {/* Design & Creative Column */}
                  <Box>
                    <Flex align="center" mb={3}>
                      <Icon as={FaPalette} color="#1dbf73" mr={2} />
                      <Heading size="sm" color="gray.700" fontWeight="600">Design & Creative</Heading>
                    </Flex>
                    <VStack align="start" spacing={2} pl={1}>
                      <Link as={RouterLink} to="/categories/graphics-design" fontSize="sm" color="#404145" fontWeight="500" _hover={{ color: '#1dbf73' }} transition="all 0.2s">
                        Graphics & Design
                      </Link>
                      <Link as={RouterLink} to="/categories/graphics-design?service=logo-design" fontSize="xs" color="gray.500" pl={2} _hover={{ color: '#1dbf73' }}>Logo Design</Link>
                      <Link as={RouterLink} to="/categories/graphics-design?service=brand-identity" fontSize="xs" color="gray.500" pl={2} _hover={{ color: '#1dbf73' }}>Brand Identity</Link>
                      <Link as={RouterLink} to="/categories/graphics-design?service=illustration" fontSize="xs" color="gray.500" pl={2} _hover={{ color: '#1dbf73' }}>Illustration</Link>
                      
                      <Link as={RouterLink} to="/categories/video-animation" fontSize="sm" color="#404145" fontWeight="500" mt={2} _hover={{ color: '#1dbf73' }} transition="all 0.2s">
                        Video & Animation
                      </Link>
                      <Link as={RouterLink} to="/categories/video-animation?service=video-editing" fontSize="xs" color="gray.500" pl={2} _hover={{ color: '#1dbf73' }}>Video Editing</Link>
                      <Link as={RouterLink} to="/categories/video-animation?service=animation" fontSize="xs" color="gray.500" pl={2} _hover={{ color: '#1dbf73' }}>Animation</Link>
                    </VStack>
                  </Box>
                  
                  {/* Digital Services Column */}
                  <Box>
                    <Flex align="center" mb={3}>
                      <Icon as={FaCode} color="#1dbf73" mr={2} />
                      <Heading size="sm" color="gray.700" fontWeight="600">Digital Services</Heading>
                    </Flex>
                    <VStack align="start" spacing={2} pl={1}>
                      <Link as={RouterLink} to="/categories/programming-tech" fontSize="sm" color="#404145" fontWeight="500" _hover={{ color: '#1dbf73' }} transition="all 0.2s">
                        Programming & Tech
                      </Link>
                      <Link as={RouterLink} to="/categories/programming-tech?service=web-development" fontSize="xs" color="gray.500" pl={2} _hover={{ color: '#1dbf73' }}>Web Development</Link>
                      <Link as={RouterLink} to="/categories/programming-tech?service=mobile-apps" fontSize="xs" color="gray.500" pl={2} _hover={{ color: '#1dbf73' }}>Mobile Apps</Link>
                      <Link as={RouterLink} to="/categories/programming-tech?service=game-development" fontSize="xs" color="gray.500" pl={2} _hover={{ color: '#1dbf73' }}>Game Development</Link>
                      
                      <Link as={RouterLink} to="/categories/digital-marketing" fontSize="sm" color="#404145" fontWeight="500" mt={2} _hover={{ color: '#1dbf73' }} transition="all 0.2s">
                        Digital Marketing
                      </Link>
                      <Link as={RouterLink} to="/categories/digital-marketing?service=social-media" fontSize="xs" color="gray.500" pl={2} _hover={{ color: '#1dbf73' }}>Social Media</Link>
                      <Link as={RouterLink} to="/categories/digital-marketing?service=seo" fontSize="xs" color="gray.500" pl={2} _hover={{ color: '#1dbf73' }}>SEO</Link>
                    </VStack>
                  </Box>
                  
                  {/* Writing & Business Column */}
                  <Box>
                    <Flex align="center" mb={3}>
                      <Icon as={FaPenFancy} color="#1dbf73" mr={2} />
                      <Heading size="sm" color="gray.700" fontWeight="600">Writing & Business</Heading>
                    </Flex>
                    <VStack align="start" spacing={2} pl={1}>
                      <Link as={RouterLink} to="/categories/writing-translation" fontSize="sm" color="#404145" fontWeight="500" _hover={{ color: '#1dbf73' }} transition="all 0.2s">
                        Writing & Translation
                      </Link>
                      <Link as={RouterLink} to="/categories/writing-translation?service=articles-blogs" fontSize="xs" color="gray.500" pl={2} _hover={{ color: '#1dbf73' }}>Articles & Blogs</Link>
                      <Link as={RouterLink} to="/categories/writing-translation?service=translation" fontSize="xs" color="gray.500" pl={2} _hover={{ color: '#1dbf73' }}>Translation</Link>
                      
                      <Link as={RouterLink} to="/categories/business" fontSize="sm" color="#404145" fontWeight="500" mt={2} _hover={{ color: '#1dbf73' }} transition="all 0.2s">
                        Business
                      </Link>
                      <Link as={RouterLink} to="/categories/business?service=virtual-assistant" fontSize="xs" color="gray.500" pl={2} _hover={{ color: '#1dbf73' }}>Virtual Assistant</Link>
                      <Link as={RouterLink} to="/categories/business?service=market-research" fontSize="xs" color="gray.500" pl={2} _hover={{ color: '#1dbf73' }}>Market Research</Link>
                    </VStack>
                  </Box>
                  
                  {/* Media & Other Services Column */}
                  <Box>
                    <Flex align="center" mb={3}>
                      <Icon as={FaCamera} color="#1dbf73" mr={2} />
                      <Heading size="sm" color="gray.700" fontWeight="600">Media & Specialized</Heading>
                    </Flex>
                    <VStack align="start" spacing={2} pl={1}>
                      <Link as={RouterLink} to="/categories/photography" fontSize="sm" color="#404145" fontWeight="500" _hover={{ color: '#1dbf73' }} transition="all 0.2s">
                        Photography
                      </Link>
                      <Link as={RouterLink} to="/categories/music-audio" fontSize="sm" color="#404145" fontWeight="500" _hover={{ color: '#1dbf73' }} transition="all 0.2s">
                        Music & Audio
                      </Link>
                      
                      <Link as={RouterLink} to="/categories/ai-services" fontSize="sm" color="#404145" fontWeight="500" mt={2} _hover={{ color: '#1dbf73' }} transition="all 0.2s">
                        AI Services
                      </Link>
                      <Link as={RouterLink} to="/categories/ai-services?service=chatbots" fontSize="xs" color="gray.500" pl={2} _hover={{ color: '#1dbf73' }}>AI Chatbots</Link>
                      <Link as={RouterLink} to="/categories/ai-services?service=content-generation" fontSize="xs" color="gray.500" pl={2} _hover={{ color: '#1dbf73' }}>Content Generation</Link>
                      
                      <Box pt={2}>
                        <Link as={RouterLink} to="/categories" fontSize="sm" fontWeight="bold" color="#1dbf73" _hover={{ textDecoration: 'underline' }}>
                          Explore All Categories →
                        </Link>
                      </Box>
                    </VStack>
                  </Box>
                </Grid>
              </PopoverContent>
            </Popover>
            
            <Text
              as="span"
              fontSize="sm"
              fontWeight="medium"
              color="#404145"
              cursor="pointer"
              px={2}
              py={1}
              _hover={{ color: '#1dbf73', textDecoration: 'underline' }}
              transition="color 0.2s"
              onClick={(e) => handleProtectedLink(e, '/explore')}
            >
              Explore
            </Text>
            {/* Auth Buttons */}
            {!user && (
              <Flex gap={3} display={{ base: 'none', md: 'flex' }} alignItems="center">
                <Text
                  as={RouterLink}
                  to="/login"
                  fontSize="sm"
                  fontWeight="medium"
                  color="#404145"
                  cursor="pointer"
                  px={2}
                  py={1}
                  _hover={{ color: '#1dbf73', textDecoration: 'underline' }}
                  transition="color 0.2s"
                  display="flex"
                  alignItems="center"
                >
                  Login
                </Text>
                <Menu closeOnSelect>
                  <MenuButton
                    as={Button}
                    size="sm"
                    colorScheme="green"
                    borderRadius="full"
                    fontWeight="bold"
                    px={5}
                    _hover={{ bg: '#13a463', transform: 'translateY(-1px)' }}
                    _active={{ transform: 'translateY(0)' }}
                    transition="all 0.2s"
                    rightIcon={<ChevronDownIcon />}
                  >
                    Sign Up
                  </MenuButton>
                  <MenuList zIndex={2}>
                    <MenuItem 
                      as={RouterLink} 
                      to="/register?role=client"
                      icon={<Icon as={FaBriefcase} color="blue.600" />}
                    >
                      Sign Up as Client
                    </MenuItem>
                    <MenuItem 
                      as={RouterLink} 
                      to="/register?role=freelancer"
                      icon={<Icon as={FaLaptopCode} color="green.600" />}
                    >
                      Sign Up as Freelancer
                    </MenuItem>
                  </MenuList>
                </Menu>
              </Flex>
            )}
            {user && (
              <Menu>
                <MenuButton
                  as={Avatar}
                  size="sm"
                  name={user.displayName || 'User'}
                  src={user.photoURL}
                  cursor="pointer"
                />
                <MenuList>
                  <MenuItem as={RouterLink} to="/dashboard">Dashboard</MenuItem>
                  <MenuItem as={RouterLink} to="/profile">Profile</MenuItem>
                  <MenuDivider />
                  <MenuItem onClick={handleLogout}>Logout</MenuItem>
                </MenuList>
              </Menu>
            )}
          </Flex>
        </Flex>
      </Flex>

      <Collapse in={isMenuOpen} animateOpacity>
        <MobileNav user={user} loading={loading} openAuthPopup={openAuthPopup} />
      </Collapse>
    </Box>
  );
};

export default Navbar;
