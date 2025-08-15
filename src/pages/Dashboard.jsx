import React from 'react';
import {
  Box,
  Grid,
  Heading,
  Text,
  Stat,
  StatLabel,
  StatNumber,
  StatHelpText,
  StatArrow,
  SimpleGrid,
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  Button,
  VStack,
  HStack,
  Badge,
  Avatar,
  useColorModeValue,
  Flex,
} from '@chakra-ui/react';
import { useSelector } from 'react-redux';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../firebase';

const Dashboard = () => {
  const { user } = useSelector((state) => state.auth);
  const [stats, setStats] = React.useState({
    totalEarnings: 0,
    completedJobs: 0,
    activeJobs: 0,
    proposals: 0,
  });
  const [postedGigs, setPostedGigs] = React.useState([]);
  const navigate = useNavigate();
  const cardBg = useColorModeValue('white', 'gray.800');
  const accent = '#1dbf73';

  React.useEffect(() => {
    // Fetch user stats from API
    const fetchStats = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/users/stats', {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        });
        const data = await response.json();
        if (response.ok) {
          setStats(data);
        }
      } catch (error) {
        console.error('Error fetching stats:', error);
      }
    };
    fetchStats();
  }, []);

  React.useEffect(() => {
    const fetchGigs = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, 'gigs'));
        const gigsData = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setPostedGigs(gigsData);
      } catch (error) {
        console.error('Error fetching gigs:', error);
      }
    };
    fetchGigs();
  }, []);

  return (
    <Box minH="100vh" bgGradient="linear(to-br, #f7f7f7, #e5f5ec, #f0f9ff)" py={10} px={{ base: 2, md: 8 }}>
      <VStack gap={8} align="stretch">
        {/* Header with avatar */}
        <Flex align="center" gap={4} mb={2}>
          <Avatar size="lg" name={user?.name} src={user?.avatar} bg={accent} color="white" />
          <Box>
            <Heading size="lg">Welcome back, {user?.name || user?.email || 'User'}!</Heading>
            <Text color="gray.600">Here's what's happening with your account</Text>
          </Box>
        </Flex>

        {/* Stats Section */}
        <SimpleGrid columns={{ base: 1, md: 2, lg: 4 }} gap={6}>
          <Stat px={4} py={5} shadow="xl" border="1px solid" borderColor="gray.200" rounded="2xl" bg={cardBg}>
            <StatLabel color="gray.600">Total Earnings</StatLabel>
            <StatNumber color={accent}>${stats.totalEarnings}</StatNumber>
            <StatHelpText>
              <StatArrow type="increase" />
              23.36%
            </StatHelpText>
          </Stat>
          <Stat px={4} py={5} shadow="xl" border="1px solid" borderColor="gray.200" rounded="2xl" bg={cardBg}>
            <StatLabel color="gray.600">Completed Jobs</StatLabel>
            <StatNumber color="blue.500">{stats.completedJobs}</StatNumber>
            <StatHelpText>
              <StatArrow type="increase" />
              9.05%
            </StatHelpText>
          </Stat>
          <Stat px={4} py={5} shadow="xl" border="1px solid" borderColor="gray.200" rounded="2xl" bg={cardBg}>
            <StatLabel color="gray.600">Active Jobs</StatLabel>
            <StatNumber color="purple.500">{stats.activeJobs}</StatNumber>
            <StatHelpText>
              <StatArrow type="decrease" />
              2.36%
            </StatHelpText>
          </Stat>
          <Stat px={4} py={5} shadow="xl" border="1px solid" borderColor="gray.200" rounded="2xl" bg={cardBg}>
            <StatLabel color="gray.600">Proposals</StatLabel>
            <StatNumber color="teal.500">{stats.proposals}</StatNumber>
            <StatHelpText>
              <StatArrow type="increase" />
              14.05%
            </StatHelpText>
          </Stat>
        </SimpleGrid>

        {/* Posted Gigs Section */}
        <Box>
          <Heading size="md" mb={4}>Your Posted Gigs</Heading>
          {postedGigs.length === 0 ? (
            <Text color="gray.500">You haven't posted any gigs yet.</Text>
          ) : (
            <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} gap={6}>
              {postedGigs.map((gig, idx) => (
                <Card key={idx} bg={cardBg} borderRadius="2xl" boxShadow="md">
                  <CardHeader>
                    <Heading size="sm">{gig.title}</Heading>
                  </CardHeader>
                  <CardBody>
                    <Text>{gig.description}</Text>
                    <Text color="green.500" fontWeight="bold" mt={2}>${gig.price}</Text>
                    <Text color="purple.500">Delivery: {gig.deliveryTime} days</Text>
                  </CardBody>
                  <CardFooter>
                    <Button colorScheme="teal" variant="solid" borderRadius="full" onClick={() => navigate(`/gigs/${gig.id || idx}/edit`)}>Edit</Button>
                  </CardFooter>
                </Card>
              ))}
            </SimpleGrid>
          )}
        </Box>

        {/* Recent Activity Section */}
        <Grid templateColumns={{ base: '1fr', lg: '2fr 1fr' }} gap={8}>
          <VStack gap={6} align="stretch">
            <Heading size="md">Recent Jobs</Heading>
            <Card bg={cardBg} borderRadius="2xl" boxShadow="md">
              <CardHeader>
                <Heading size="md">Web Development Project</Heading>
              </CardHeader>
              <CardBody>
                <Text>Building a responsive website with React and Node.js</Text>
                <HStack mt={4}>
                  <Badge colorScheme="green">In Progress</Badge>
                  <Text fontSize="sm">Due in 5 days</Text>
                </HStack>
              </CardBody>
              <CardFooter>
                <Button as={RouterLink} to="/jobs/1" colorScheme="teal" borderRadius="full">
                  View Details
                </Button>
              </CardFooter>
            </Card>
            <Card bg={cardBg} borderRadius="2xl" boxShadow="md">
              <CardHeader>
                <Heading size="md">UI/UX Design</Heading>
              </CardHeader>
              <CardBody>
                <Text>Creating a modern dashboard interface</Text>
                <HStack mt={4}>
                  <Badge colorScheme="blue">Completed</Badge>
                  <Text fontSize="sm">Completed 2 days ago</Text>
                </HStack>
              </CardBody>
              <CardFooter>
                <Button as={RouterLink} to="/jobs/2" colorScheme="teal" borderRadius="full">
                  View Details
                </Button>
              </CardFooter>
            </Card>
          </VStack>
          <VStack gap={6} align="stretch">
            <Heading size="md">Recent Messages</Heading>
            <Card bg={cardBg} borderRadius="2xl" boxShadow="md">
              <CardBody>
                <VStack gap={4} align="stretch">
                  <HStack>
                    <Avatar size="sm" name="John Doe" />
                    <Box>
                      <Text fontWeight="bold">John Doe</Text>
                      <Text fontSize="sm" color="gray.600">
                        Hey, I have a new project for you...
                      </Text>
                    </Box>
                  </HStack>
                  <HStack>
                    <Avatar size="sm" name="Jane Smith" />
                    <Box>
                      <Text fontWeight="bold">Jane Smith</Text>
                      <Text fontSize="sm" color="gray.600">
                        The design looks great! Let's proceed...
                      </Text>
                    </Box>
                  </HStack>
                </VStack>
              </CardBody>
              <CardFooter>
                <Button as={RouterLink} to="/messages" colorScheme="teal" width="full" borderRadius="full">
                  View All Messages
                </Button>
              </CardFooter>
            </Card>
          </VStack>
        </Grid>
      </VStack>
    </Box>
  );
};

export default Dashboard; 