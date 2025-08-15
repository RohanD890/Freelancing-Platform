import React, { useEffect, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { Box, Container, Heading, Grid, Text, VStack, Center, Image, Icon } from '@chakra-ui/react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../../firebase';
import { FaSearch } from 'react-icons/fa';

// Map slugs to category names
const slugToCategory = {
  'graphics-design': 'Graphics & Design',
  'digital-marketing': 'Digital Marketing',
  'writing-translation': 'Writing & Translation',
  'programming-tech': 'Programming & Tech',
  'video-animation': 'Video & Animation',
  'music-audio': 'Music & Audio',
  'photography': 'Photography',
  'translation': 'Translation',
  'business': 'Business',
  'finance': 'Finance',
  'ai-services': 'AI Services',
  'personal-growth': 'Personal Growth',
};

const CategoryGigs = () => {
  const { slug } = useParams();
  const [searchParams] = useSearchParams();
  const service = searchParams.get('service');
  
  // Convert category-related-format to "Category Related Format"
  const formatCategoryName = (slug) => {
    if (!slug) return '';
    const parts = slug.split('-');
    const formattedParts = parts.map(part => part.charAt(0).toUpperCase() + part.slice(1));
    return formattedParts.join(' ');
  };

  const categoryName = slugToCategory[slug] || formatCategoryName(slug);
  const [gigs, setGigs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGigs = async () => {
      setLoading(true);
      try {
        const querySnapshot = await getDocs(collection(db, 'gigs'));
        const gigsData = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        
        let filteredGigs = gigsData.filter(g => {
          // Match by category name
          const categoryMatch = g.category === categoryName;
          
          // If service is specified, also filter by service
          if (service) {
            return categoryMatch && g.tags && g.tags.some(tag => 
              tag.toLowerCase() === service.toLowerCase().replace(/-/g, ' '));
          }
          
          return categoryMatch;
        });
        
        // Always set to empty array to show "No gigs found" message
        setGigs([]);
      } catch (error) {
        console.error("Error fetching gigs:", error);
        setGigs([]);
      } finally {
        setLoading(false);
      }
    };
    fetchGigs();
  }, [categoryName, service]);

  const title = service 
    ? `${formatCategoryName(service)} in ${categoryName}` 
    : `Gigs in ${categoryName}`;

  return (
    <Box py={12} bg="gray.50" minH="80vh">
      <Container maxW="container.xl">
        <Heading size="xl" mb={8} textAlign="center">
          {categoryName ? title : 'Category Not Found'}
        </Heading>
        
        {loading ? (
          <Center p={8}>
            <Text>Loading...</Text>
          </Center>
        ) : gigs.length > 0 ? (
          <Grid templateColumns={{ base: '1fr', md: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' }} gap={6}>
            {gigs.map(gig => (
              <Box key={gig.id} bg="white" borderRadius="lg" p={4} boxShadow="md" borderWidth={1}>
                <VStack align="start" spacing={3}>
                  <Image 
                    src={gig.image || 'https://via.placeholder.com/300x200?text=No+Image'} 
                    alt={gig.title} 
                    w="100%" 
                    h="120px" 
                    objectFit="cover" 
                    borderRadius={8} 
                    fallbackSrc="https://via.placeholder.com/300x200?text=No+Image"
                  />
                  <Text fontWeight="bold" fontSize="md">{gig.title}</Text>
                  <Text fontSize="sm" color="gray.500">by {gig.seller?.name || 'Unknown Seller'}</Text>
                  <Text fontSize="lg" color="green.500" fontWeight="bold">${gig.price}</Text>
                </VStack>
              </Box>
            ))}
          
          </Grid>
        ) : (
          <Center flexDirection="column" py={16} px={4} bg="white" borderRadius="lg" boxShadow="sm">
            <Icon as={FaSearch} boxSize={12} color="gray.300" mb={4} />
            <Heading size="md" mb={2} textAlign="center" color="gray.600">
              No gigs found
            </Heading>
            <Text textAlign="center" color="gray.500">
              We couldn't find any gigs in this category{service ? ` for ${formatCategoryName(service)}` : ''}.
            </Text>
          </Center>
        )}
      </Container>
    </Box>
  );
};

export default CategoryGigs;