import React, { useEffect } from 'react';
import {
  Box,
  Container,
  Heading,
  Text,
  Button,
  Stack,
  Grid,
  Flex,
  Icon,
  Image,
  useColorModeValue,
} from '@chakra-ui/react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { FaRocket, FaGlobe, FaBrain, FaShieldAlt, FaClock, FaHandshake, FaQuestionCircle, FaComments } from 'react-icons/fa';
import { db } from '../firebase';


// Video background component
const VideoBackground = () => (
  <Box
    position="absolute"
    top={0}
    left={0}
    width="100%"
    height="100%"
    zIndex={0}
    overflow="hidden"
  >
    <video
      autoPlay
      loop
      muted
      playsInline
      style={{
        width: "100%",
        height: "100%",
        objectFit: "cover",
        filter: "brightness(0.7)",
        display: "block"
      }}
      src="/videos/freelancing2.mp4"
    >
      Sorry, your browser does not support embedded videos.
    </video>
  </Box>
);

const Home = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = e.clientX;
      const y = e.clientY;
      document.documentElement.style.setProperty('--x', x);
      document.documentElement.style.setProperty('--y', y);
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const handleGenerate = (e) => {
    e.preventDefault();
    // ...validation...
    const gig = generateGig(form);
    setGenerated(gig);
    setStep(2); // This should show the preview step
  };

  return (
    <Box bg="#e5f5ec" position="relative" overflow="hidden" minH="100vh" w="100%">
        {/* Gradient overlays at corners */}
        <Box position="absolute" top={0} left={0} width="350px" height="350px" zIndex={1} pointerEvents="none" style={{background: 'radial-gradient(circle at top left, #1dbf73 0%, transparent 70%)', opacity: 0.18}} />
        <Box position="absolute" bottom={0} right={0} width="350px" height="350px" zIndex={1} pointerEvents="none" style={{background: 'radial-gradient(circle at bottom right, #404145 0%, transparent 70%)', opacity: 0.15}} />

        {/* Background Elements */}
        <div className="background-animation">
          <div className="illustrator-elements parallax-bg" />
          <div className="gradient-overlay" />
          <div className="wave" />
          <div className="wave" />
        </div>

        {/* Hero Section */}
        <Box py={20} position="relative" className="glow-accent" overflow="hidden" minHeight="calc(100vh - 40px)" bg="transparent">
          {/* Video Background behind heading */}
          <VideoBackground />

          <Container maxW="container.xl" position="relative" zIndex={2} h="100%">
            <Grid templateColumns={{ base: '1fr', lg: '1fr 1fr' }} gap={12} alignItems="center">
              <Box>
                {/* Remove the Box behind the heading and add popup animation */}
                <Heading
                  as="h1"
                  size="2xl"
                  className="gradient-text"
                  lineHeight="shorter"
                  mb={6}
                  color="white"
                  sx={{
                    animation: 'popup 1s ease-out',
                    '@keyframes popup': {
                      '0%': { 
                        opacity: 0,
                        transform: 'translateY(20px) scale(0.9)'
                      },
                      '100%': { 
                        opacity: 1,
                        transform: 'translateY(0) scale(1)'
                      }
                    }
                  }}
                >
                  Where Talent Meets
                  <br />
                  Opportunity
                </Heading>
                
                {/* Fix typing animation for description */}
                <Box 
                  className="typing-container" 
                  mb={8} 
                  position="relative" 
                  width="fit-content"
                  sx={{
                    '& > *:not(:last-child)': {
                      marginBottom: '0.5rem'
                    }
                  }}
                >
                  <Text 
                    fontSize="xl" 
                    color="white"
                    className="typing-line"
                    position="relative"
                    sx={{
                      overflow: 'hidden',
                      whiteSpace: 'nowrap',
                      margin: 0,
                      display: 'block',
                      animation: 'typing1 1.5s steps(40, end)',
                      animationFillMode: 'forwards',
                      '@keyframes typing1': {
                        from: { width: '0' },
                        to: { width: '100%' }
                      },
                      '&::after': {
                        content: '""',
                        position: 'absolute',
                        right: '-3px',
                        top: 0,
                        bottom: 0,
                        width: '3px',
                        backgroundColor: 'white',
                        animation: 'blink .75s step-end infinite, hideCursor .1s 1.7s forwards',
                        '@keyframes hideCursor': {
                          to: { opacity: 0 }
                        }
                      }
                    }}
                  >
                    Join the future of work with our AI-powered freelance marketplace.
                  </Text>
                  <Text 
                    fontSize="xl" 
                    color="white"
                    className="typing-line"
                    position="relative"
                    sx={{
                      overflow: 'hidden',
                      whiteSpace: 'nowrap',
                      margin: 0,
                      display: 'block',
                      width: '0%',
                      opacity: 0,
                      animation: 'typing2 1.5s steps(40, end) 1.7s forwards, fadeIn .1s 1.7s forwards',
                      '@keyframes typing2': {
                        from: { width: '0' },
                        to: { width: '100%' }
                      },
                      '@keyframes fadeIn': {
                        to: { opacity: 1 }
                      },
                      '&::after': {
                        content: '""',
                        position: 'absolute',
                        right: '-3px',
                        top: 0,
                        bottom: 0,
                        width: '3px',
                        backgroundColor: 'white',
                        opacity: 0,
                        animation: 'fadeIn .1s 1.7s forwards, blink .75s step-end 1.7s infinite, hideCursor .1s 3.3s forwards'
                      }
                    }}
                  >
                    Connect with top talent, collaborate seamlessly,
                  </Text>
                  <Text 
                    fontSize="xl" 
                    color="white"
                    className="typing-line"
                    position="relative"
                    sx={{
                      overflow: 'hidden',
                      whiteSpace: 'nowrap',
                      margin: 0,
                      display: 'block',
                      width: '0%',
                      opacity: 0,
                      animation: 'typing3 1.5s steps(30, end) 3.3s forwards, fadeIn .1s 3.3s forwards',
                      '@keyframes typing3': {
                        from: { width: '0' },
                        to: { width: '100%' }
                      },
                      '&::after': {
                        content: '""',
                        position: 'absolute',
                        right: '-3px',
                        top: 0,
                        bottom: 0,
                        width: '3px',
                        backgroundColor: 'white',
                        opacity: 0,
                        animation: 'fadeIn .1s 3.3s forwards, blink .75s step-end 3.3s infinite',
                        '@keyframes blink': {
                          '50%': { opacity: 0 }
                        }
                      }
                    }}
                  >
                    and bring your ideas to life.
                  </Text>
                </Box>
                <Stack direction={{ base: 'column', sm: 'row' }} spacing={4}>
                  <Button
                    as={RouterLink}
                    to="/explore"
                    size="lg"
                    className="card-3d"
                    bg="transparent"
                    border="1px solid"
                    borderColor="blue.400"
                    color="blue.400"
                    _hover={{
                      bg: 'blue.400',
                      color: 'white',
                    }}
                  >
                    Explore Talent
                  </Button>
                  <Button
                    as={RouterLink}
                    to="/register"
                    size="lg"
                    className="card-3d"
                    bgGradient="linear(to-r, blue.400, teal.400)"
                    color="white"
                    _hover={{
                      bgGradient: 'linear(to-r, blue.500, teal.500)',
                    }}
                  >
                    Get Started
                  </Button>
                </Stack>
              </Box>
            </Grid>
          </Container>
        </Box>

        {/* Features Grid */}
        <Box py={20} position="relative">
          <Container maxW="container.xl">
            <Grid
              templateColumns={{ base: '1fr', md: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' }}
              gap={8}
            >
              {features.map((feature, index) => (
                <Box
                  key={index}
                  className="card-3d"
                  p={8}
                  textAlign="center"
                  position="relative"
                  overflow="hidden"
                  role="group"
                  bg="rgba(255, 255, 255, 0.03)"
                  backdropFilter="blur(10px)"
                >
                  {/* Background Image */}
                  <Box
                    position="absolute"
                    top={0}
                    left={0}
                    right={0}
                    bottom={0}
                    opacity={0}
                    transition="all 0.3s ease"
                    _groupHover={{ opacity: 0.1 }}
                    backgroundImage={`url(${feature.bgImage})`}
                    backgroundSize="cover"
                    backgroundPosition="center"
                    zIndex={0}
                  />

                  {/* Content */}
                  <Box position="relative" zIndex={1}>
                    <Flex
                      w={16}
                      h={16}
                      align="center"
                      justify="center"
                      borderRadius="full"
                      bg="whiteAlpha.100"
                      mb={4}
                      mx="auto"
                      className="floating"
                      transition="all 0.3s ease"
                      _groupHover={{
                        bg: 'whiteAlpha.200',
                        transform: 'scale(1.1) translateY(-5px)',
                      }}
                    >
                      <Icon
                        as={feature.icon}
                        w={8}
                        h={8}
                        color="blue.400"
                        transition="all 0.3s ease"
                        _groupHover={{
                          color: 'blue.300',
                          transform: 'rotate(360deg)',
                        }}
                      />
                    </Flex>
                    <Text
                      fontSize="xl"
                      fontWeight="bold"
                      mb={4}
                      className="gradient-text"
                      transition="all 0.3s ease"
                      _groupHover={{
                        transform: 'translateY(-2px)',
                      }}
                    >
                      {feature.title}
                    </Text>
                    <Text
                      color="black"
                      bg="whiteAlpha.900"
                      p={3}
                      borderRadius="md"
                      transition="all 0.3s ease"
                      _groupHover={{
                        bg: 'white',
                        transform: 'translateY(2px)',
                      }}
                    >
                      {feature.description}
                    </Text>
                  </Box>
                </Box>
              ))}
            </Grid>
          </Container>
        </Box>

        {/* Stats Section */}
        <Box py={16} className="glass" position="relative" overflow="hidden">
          <div className="tech-pattern" />
          <Container maxW="container.xl">
            <Grid templateColumns={{ base: '1fr', md: 'repeat(3, 1fr)' }} gap={8}>
              {stats.map((stat, index) => (
                <Box
                  key={index}
                  textAlign="center"
                  p={6}
                  className="card-3d"
                >
                  <Text
                    fontSize="5xl"
                    fontWeight="bold"
                    className="gradient-text"
                    mb={2}
                  >
                    {stat.number}
                  </Text>
                  <Text fontSize="lg" color="black">
                    {stat.label}
                  </Text>
                </Box>
              ))}
            </Grid>
          </Container>
        </Box>

        {/* For Clients Section */}
        <Box py={20} bg="white" position="relative">
          <Container maxW="container.xl">
            <Heading as="h2" size="xl" mb={8} textAlign="center" className="gradient-text">
              For Clients
            </Heading>
            <Grid templateColumns={{ base: '1fr', md: 'repeat(3, 1fr)' }} gap={8}>
              <Box p={8} className="card-3d" textAlign="center" _hover={{ transform: 'scale(1.05)' }} transition="all 0.3s">
                <Icon as={FaHandshake} w={12} h={12} color="green.400" mb={4} />
                <Text fontWeight="bold" fontSize="xl" mb={2}>Hire Top Talent</Text>
                <Text>Access a global pool of verified professionals for any project.</Text>
              </Box>
              <Box p={8} className="card-3d" textAlign="center" _hover={{ transform: 'scale(1.05)' }} transition="all 0.3s">
                <Icon as={FaClock} w={12} h={12} color="blue.400" mb={4} />
                <Text fontWeight="bold" fontSize="xl" mb={2}>Fast Turnaround</Text>
                <Text>Get your work done quickly with milestone-based delivery.</Text>
              </Box>
              <Box p={8} className="card-3d" textAlign="center" _hover={{ transform: 'scale(1.05)' }} transition="all 0.3s">
                <Icon as={FaShieldAlt} w={12} h={12} color="purple.400" mb={4} />
                <Text fontWeight="bold" fontSize="xl" mb={2}>Secure Payments</Text>
                <Text>Pay safely and only when you're satisfied with the results.</Text>
              </Box>
            </Grid>
          </Container>
        </Box>

        {/* For Freelancers Section */}
        <Box py={20} bg="#f7fafc" position="relative">
          <Container maxW="container.xl">
            <Heading as="h2" size="xl" mb={8} textAlign="center" className="gradient-text">
              For Freelancers
            </Heading>
            <Grid templateColumns={{ base: '1fr', md: 'repeat(3, 1fr)' }} gap={8}>
              <Box p={8} className="card-3d" textAlign="center" _hover={{ transform: 'scale(1.05)' }} transition="all 0.3s">
                <Icon as={FaRocket} w={12} h={12} color="orange.400" mb={4} />
                <Text fontWeight="bold" fontSize="xl" mb={2}>Grow Your Career</Text>
                <Text>Showcase your skills and get matched with top clients.</Text>
              </Box>
              <Box p={8} className="card-3d" textAlign="center" _hover={{ transform: 'scale(1.05)' }} transition="all 0.3s">
                <Icon as={FaGlobe} w={12} h={12} color="teal.400" mb={4} />
                <Text fontWeight="bold" fontSize="xl" mb={2}>Work Anywhere</Text>
                <Text>Enjoy the freedom to work remotely and on your own terms.</Text>
              </Box>
              <Box p={8} className="card-3d" textAlign="center" _hover={{ transform: 'scale(1.05)' }} transition="all 0.3s">
                <Icon as={FaBrain} w={12} h={12} color="pink.400" mb={4} />
                <Text fontWeight="bold" fontSize="xl" mb={2}>AI-Powered Matching</Text>
                <Text>Let our smart algorithms connect you with the best gigs.</Text>
              </Box>
            </Grid>
          </Container>
        </Box>

        {/* Trusted by Brands Section */}
        <Box py={16} bg="white" position="relative" overflow="hidden">
          <Container maxW="container.xl">
            <Heading as="h2" size="xl" mb={8} textAlign="center" className="gradient-text">
              Trusted by Leading Brands
            </Heading>
            
            {/* Scrolling brands carousel */}
            <Box 
              position="relative" 
              overflow="hidden"
              sx={{
                '&::before, &::after': {
                  content: '""',
                  position: 'absolute',
                  top: 0,
                  width: '100px',
                  height: '100%',
                  zIndex: 2
                },
                '&::before': {
                  left: 0,
                  background: 'linear-gradient(to right, white, transparent)'
                },
                '&::after': {
                  right: 0,
                  background: 'linear-gradient(to left, white, transparent)'
                }
              }}
            >
              <Flex 
                py={4}
                sx={{
                  '@keyframes scroll': {
                    '0%': { transform: 'translateX(0)' },
                    '100%': { transform: 'translateX(-50%)' }
                  },
                  animation: 'scroll 30s linear infinite',
                  width: 'fit-content',
                  display: 'flex',
                  flexWrap: 'nowrap'
                }}
              >
                {/* First set of logos (duplicated for continuous scroll) */}
                {[
                  'https://upload.wikimedia.org/wikipedia/commons/a/ab/Logo_TV_2015.png',
                  'https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg',
                  'https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg',
                  'https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg',
                  'https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg',
                  'https://upload.wikimedia.org/wikipedia/commons/6/6e/Amazon_logo.svg',
                  'https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg',
                  'https://upload.wikimedia.org/wikipedia/commons/e/e8/Tesla_logo.png',
                  'https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg',
                  'https://upload.wikimedia.org/wikipedia/commons/0/05/Facebook_Logo_(2019).png',
                  'https://upload.wikimedia.org/wikipedia/commons/e/e1/Logo_of_YouTube_%282015-2017%29.svg',
                  'https://upload.wikimedia.org/wikipedia/commons/9/95/Instagram_logo_2022.svg',
                  'https://upload.wikimedia.org/wikipedia/commons/0/01/LinkedIn_Logo.svg',
                  'https://upload.wikimedia.org/wikipedia/commons/9/91/Chevron_Logo.svg',
                  'https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg'
                ].map((logo, idx) => (
                  <Box key={idx} mx={8} display="flex" alignItems="center" justifyContent="center" opacity={0.8} _hover={{ opacity: 1, transform: 'scale(1.08)' }} transition="all 0.3s">
                    <img src={logo} alt="Brand logo" style={{ height: 40, maxWidth: 120, objectFit: 'contain' }} />
                  </Box>
                ))}
                
                {/* Duplicate logos for seamless scrolling */}
                {[
                  'https://upload.wikimedia.org/wikipedia/commons/a/ab/Logo_TV_2015.png',
                  'https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg',
                  'https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg',
                  'https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg',
                  'https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg',
                  'https://upload.wikimedia.org/wikipedia/commons/6/6e/Amazon_logo.svg',
                  'https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg',
                  'https://upload.wikimedia.org/wikipedia/commons/e/e8/Tesla_logo.png',
                  'https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg',
                  'https://upload.wikimedia.org/wikipedia/commons/0/05/Facebook_Logo_(2019).png',
                  'https://upload.wikimedia.org/wikipedia/commons/e/e1/Logo_of_YouTube_%282015-2017%29.svg',
                  'https://upload.wikimedia.org/wikipedia/commons/9/95/Instagram_logo_2022.svg',
                  'https://upload.wikimedia.org/wikipedia/commons/0/01/LinkedIn_Logo.svg',
                  'https://upload.wikimedia.org/wikipedia/commons/9/91/Chevron_Logo.svg',
                  'https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg'
                ].map((logo, idx) => (
                  <Box key={`dup-${idx}`} mx={8} display="flex" alignItems="center" justifyContent="center" opacity={0.8} _hover={{ opacity: 1, transform: 'scale(1.08)' }} transition="all 0.3s">
                    <img src={logo} alt="Brand logo" style={{ height: 40, maxWidth: 120, objectFit: 'contain' }} />
                  </Box>
                ))}
              </Flex>
            </Box>
          </Container>
        </Box>

        {/* Top Skills Section */}
        <Box py={20} bg="#f7fafc" position="relative">
          <Container maxW="container.xl">
            <Heading as="h2" size="xl" mb={8} textAlign="center" className="gradient-text">
              Top Skills in Demand
            </Heading>
            <Flex wrap="wrap" justify="center" gap={4}>
              {['Web Development', 'Graphic Design', 'Content Writing', 'Digital Marketing', 'Mobile Apps', 'SEO', 'UI/UX', 'Data Analysis', 'Video Editing', 'Translation', 'Virtual Assistant', 'Accounting', 'Project Management', 'Customer Support', 'Sales'].map((skill, idx) => (
                <Box key={idx} px={6} py={3} bg="white" borderRadius="full" boxShadow="md" fontWeight="bold" fontSize="lg" className="card-3d" _hover={{ bg: 'teal.100', transform: 'scale(1.08)' }} transition="all 0.3s">
                  {skill}
                </Box>
              ))}
            </Flex>
          </Container>
        </Box>

        {/* AI Features Section */}
        <Box py={20} bg="white" position="relative">
          <Container maxW="container.xl">
            <Heading as="h2" size="xl" mb={8} textAlign="center" className="gradient-text">
              AI Features
            </Heading>
            <Grid templateColumns={{ base: '1fr', md: 'repeat(2, 1fr)' }} gap={10}>
              <Box p={8} className="card-3d" textAlign="center" _hover={{ transform: 'scale(1.05)' }} transition="all 0.3s">
                {/* Animated AI Icon */}
                <Box mb={4} display="flex" justifyContent="center" alignItems="center">
                  <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="ai-spin">
                    <circle cx="24" cy="24" r="20" stroke="#1dbf73" strokeWidth="4" fill="none" />
                    <circle cx="24" cy="24" r="10" fill="#1dbf73" opacity="0.2" />
                    <circle cx="24" cy="24" r="4" fill="#1dbf73" />
                  </svg>
                </Box>
                <Text fontWeight="bold" fontSize="xl" mb={2}>AI powered price suggestions</Text>
                <Text>Get smart, data-driven price recommendations for your gigs and projects.</Text>
              </Box>
              <Box p={8} className="card-3d" textAlign="center" _hover={{ transform: 'scale(1.05)' }} transition="all 0.3s">
                {/* Animated Portfolio Icon */}
                <Box mb={4} display="flex" justifyContent="center" alignItems="center">
                  <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="ai-pulse">
                    <rect x="8" y="12" width="32" height="24" rx="4" fill="#1dbf73" opacity="0.2" />
                    <rect x="14" y="18" width="20" height="12" rx="2" fill="#1dbf73" />
                    <rect x="20" y="22" width="8" height="4" rx="1" fill="#fff" />
                  </svg>
                </Box>
                <Text fontWeight="bold" fontSize="xl" mb={2}>Auto portfolio built within the website</Text>
                <Text>Showcase your work automatically as you complete projects and gigs.</Text>
              </Box>
              <Box p={8} className="card-3d" textAlign="center" _hover={{ transform: 'scale(1.05)' }} transition="all 0.3s">
                {/* Animated Recommendation Icon */}
                <Box mb={4} display="flex" justifyContent="center" alignItems="center">
                  <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="ai-bounce">
                    <circle cx="24" cy="24" r="20" fill="#1dbf73" opacity="0.2" />
                    <path d="M16 24h16M24 16v16" stroke="#1dbf73" strokeWidth="4" strokeLinecap="round" />
                    <circle cx="24" cy="24" r="4" fill="#1dbf73" />
                  </svg>
                </Box>
                <Text fontWeight="bold" fontSize="xl" mb={2}>Client & Freelancer Recommendations</Text>
                <Text>Get matched with the best clients and freelancers using AI-driven suggestions.</Text>
              </Box>
              <Box p={8} className="card-3d" textAlign="center" _hover={{ transform: 'scale(1.05)' }} transition="all 0.3s">
                {/* Animated Translation Icon */}
                <Box mb={4} display="flex" justifyContent="center" alignItems="center">
                  <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="ai-fade">
                    <rect x="8" y="12" width="32" height="24" rx="4" fill="#1dbf73" opacity="0.2" />
                    <path d="M16 24h16" stroke="#1dbf73" strokeWidth="4" strokeLinecap="round" />
                    <circle cx="16" cy="24" r="2" fill="#1dbf73" />
                    <circle cx="32" cy="24" r="2" fill="#1dbf73" />
                  </svg>
                </Box>
                <Text fontWeight="bold" fontSize="xl" mb={2}>Real time language translation in the chat</Text>
                <Text>Break language barriers and chat in real time with instant AI translation.</Text>
              </Box>
            </Grid>
          </Container>
        </Box>

        {/* Responsive Floating Message Icon */}
        <Box
          position={{ base: 'fixed', md: 'absolute' }}
          bottom={{ base: 6, md: 'auto' }}
          right={{ base: 6, md: 10 }}
          top={{ base: 'auto', md: 8 }}
          zIndex={1000}
          display="flex"
          alignItems="center"
          justifyContent="center"
        >
          <Button
            onClick={() => navigate('/messages')}
            colorScheme="teal"
            borderRadius="full"
            boxShadow="0 4px 24px rgba(0,0,0,0.12)"
            size="lg"
            p={0}
            minW={0}
            w={{ base: 14, md: 12 }}
            h={{ base: 14, md: 12 }}
            _hover={{ bg: 'teal.400', transform: 'scale(1.08)' }}
            aria-label="Messages"
            title="Messages"
          >
            <FaComments size={28} />
          </Button>
        </Box>

        {/* Footer Section */}
        <Box as="footer" py={10} bg="#222" color="white" mt={20}>
          <Container maxW="container.xl">
            <Grid templateColumns={{ base: '1fr', md: '2fr 1fr 1fr' }} gap={8} alignItems="start">
              <Box>
                <Heading as="h3" size="md" mb={4}>Freelance Platform</Heading>
                <Text mb={2}>Connecting talent with opportunity worldwide.</Text>
                <Text fontSize="sm">&copy; {new Date().getFullYear()} Freelance Platform. All rights reserved.</Text>
              </Box>
              <Box>
                <Heading as="h4" size="sm" mb={3}>Contact Us</Heading>
                <Text>Email: finelancing@gmail.com</Text>
                <Text>Phone: +1 234 567 8901</Text>
              </Box>
              <Box>
                <Heading as="h4" size="sm" mb={3}>Follow Us</Heading>
                <Flex gap={3}>
                  <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"><img src="https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/twitter.svg" alt="Twitter" style={{ width: 24, height: 24, filter: 'invert(1)' }} /></a>
                  <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"><img src="https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/facebook.svg" alt="Facebook" style={{ width: 24, height: 24, filter: 'invert(1)' }} /></a>
                  <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"><img src="https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/linkedin.svg" alt="LinkedIn" style={{ width: 24, height: 24, filter: 'invert(1)' }} /></a>
                  <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"><img src="https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/instagram.svg" alt="Instagram" style={{ width: 24, height: 24, filter: 'invert(1)' }} /></a>
                </Flex>
              </Box>
            </Grid>
          </Container>
        </Box>
      </Box>
  );
};

const features = [
  {
    icon: FaRocket,
    title: 'Quick Start',
    description: 'Launch your project in minutes with our streamlined platform',
    bgImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=300&h=200&blur=10',
  },
  {
    icon: FaGlobe,
    title: 'Global Network',
    description: 'Access top talent from around the world',
    bgImage: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=300&h=200&blur=10',
  },
  {
    icon: FaBrain,
    title: 'Smart Matching',
    description: 'AI-powered algorithms connect you with the perfect freelancers',
    bgImage: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=300&h=200&blur=10',
  },
  {
    icon: FaShieldAlt,
    title: 'Secure Payments',
    description: 'Protected transactions and milestone-based payments',
    bgImage: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&q=80&w=300&h=200&blur=10',
  },
  {
    icon: FaClock,
    title: 'Time Tracking',
    description: 'Built-in tools to manage time and productivity',
    bgImage: 'https://images.unsplash.com/photo-1506784693919-ef06d93c28d2?auto=format&fit=crop&q=80&w=300&h=200&blur=10',
  },
  {
    icon: FaHandshake,
    title: 'Quality Assured',
    description: 'Verified professionals and satisfaction guarantee',
    bgImage: 'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&q=80&w=300&h=200&blur=10',
  },
];

const stats = [
  {
    number: '1M+',
    label: 'Freelancers',
  },
  {
    number: '50K+',
    label: 'Completed Projects',
  },
  {
    number: '95%',
    label: 'Client Satisfaction',
  },
];

export default Home; 