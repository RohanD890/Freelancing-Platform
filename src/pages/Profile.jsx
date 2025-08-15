import React, { useState, useRef } from 'react';
import {
  Box,
  Container,
  Heading,
  Text,
  VStack,
  HStack,
  Avatar,
  Button,
  Divider,
  Badge,
  Grid,
  GridItem,
  Input,
  IconButton,
  useToast,
  Flex,
} from '@chakra-ui/react';
import { FaCamera, FaEdit } from 'react-icons/fa';
import { useSelector, useDispatch } from 'react-redux';
import { setUser } from '../store/slices/authSlice';
import { getStorage, ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { updateProfile } from 'firebase/auth';
import { auth } from '../firebase';

const Profile = () => {
  const { user } = useSelector((state) => state.auth);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef(null);
  const dispatch = useDispatch();
  const toast = useToast();

  const handleAvatarClick = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Check if file is an image
    if (!file.type.startsWith('image/')) {
      toast({
        title: 'Invalid file type',
        description: 'Please upload an image file',
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    // Check file size (limit to 2MB)
    if (file.size > 2 * 1024 * 1024) {
      toast({
        title: 'File too large',
        description: 'Please upload an image smaller than 2MB',
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    try {
      setIsUploading(true);

      // Upload to Firebase Storage
      const storage = getStorage();
      const storageRef = ref(storage, `avatars/${user.uid}/${file.name}`);
      await uploadBytes(storageRef, file);

      // Get download URL
      const downloadURL = await getDownloadURL(storageRef);

      // Update user profile in Firebase Auth
      if (auth.currentUser) {
        await updateProfile(auth.currentUser, {
          photoURL: downloadURL
        });
      }

      // Update Redux state
      dispatch(setUser({
        ...user,
        avatar: downloadURL
      }));

      toast({
        title: 'Avatar updated',
        description: 'Your profile picture has been updated successfully',
        status: 'success',
        duration: 3000,
        isClosable: true,
      });
    } catch (error) {
      console.error('Error uploading avatar:', error);
      toast({
        title: 'Upload failed',
        description: error.message || 'Failed to upload avatar',
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <Container maxW="container.xl" py={8}>
      <Grid templateColumns={{ base: '1fr', md: '1fr 2fr' }} gap={8}>
        {/* Profile Info */}
        <GridItem>
          <Box bg="white" p={6} borderRadius="lg" boxShadow="md">
            <VStack spacing={4} align="center">
              <Box position="relative">
                <Avatar
                  size="2xl"
                  name={user?.name}
                  src={user?.avatar}
                  cursor="pointer"
                  onClick={handleAvatarClick}
                />
                <IconButton
                  aria-label="Change avatar"
                  icon={<FaCamera />}
                  isRound
                  size="sm"
                  colorScheme="blue"
                  position="absolute"
                  bottom="0"
                  right="0"
                  onClick={handleAvatarClick}
                  isLoading={isUploading}
                />
                <Input
                  type="file"
                  accept="image/*"
                  ref={fileInputRef}
                  display="none"
                  onChange={handleFileChange}
                />
              </Box>
              <Heading size="lg">{user?.name}</Heading>
              <Badge colorScheme="blue" px={2} py={1}>
                {user?.role === 'freelancer' ? 'Freelancer' : 'Client'}
              </Badge>
              <Text color="gray.600" textAlign="center">
                {user?.bio || 'No bio provided'}
              </Text>
              <Button colorScheme="blue" size="sm" width="full">
                Edit Profile
              </Button>
            </VStack>

            <Divider my={6} />

            <VStack spacing={4} align="stretch">
              <Box>
                <Text fontWeight="bold" mb={2}>Location</Text>
                <Text color="gray.600">{user?.location || 'Not specified'}</Text>
              </Box>
              <Box>
                <Text fontWeight="bold" mb={2}>Member Since</Text>
                <Text color="gray.600">
                  {user?.createdAt
                    ? new Date(user.createdAt).toLocaleDateString()
                    : 'Not available'}
                </Text>
              </Box>
            </VStack>
          </Box>
        </GridItem>

        {/* Profile Content */}
        <GridItem>
          <VStack spacing={6} align="stretch">
            {/* Skills Section */}
            <Box bg="white" p={6} borderRadius="lg" boxShadow="md">
              <Heading size="md" mb={4}>Skills</Heading>
              <HStack spacing={2} flexWrap="wrap">
                {user?.skills?.map((skill, index) => (
                  <Badge key={index} colorScheme="blue" px={2} py={1} m={1}>
                    {skill}
                  </Badge>
                )) || <Text color="gray.600">No skills listed</Text>}
              </HStack>
            </Box>

            {/* Portfolio Section */}
            <Box bg="white" p={6} borderRadius="lg" boxShadow="md">
              <Heading size="md" mb={4}>Portfolio</Heading>
              {user?.portfolio?.length > 0 ? (
                <Grid templateColumns="repeat(auto-fill, minmax(200px, 1fr))" gap={4}>
                  {user.portfolio.map((item, index) => (
                    <Box key={index} borderWidth={1} borderRadius="md" overflow="hidden">
                      <Box height="150px" bg="gray.100" />
                      <Box p={3}>
                        <Text fontWeight="bold">{item.title}</Text>
                        <Text fontSize="sm" color="gray.600">{item.description}</Text>
                      </Box>
                    </Box>
                  ))}
                </Grid>
              ) : (
                <Text color="gray.600">No portfolio items</Text>
              )}
            </Box>

            {/* Reviews Section */}
            <Box bg="white" p={6} borderRadius="lg" boxShadow="md">
              <Heading size="md" mb={4}>Reviews</Heading>
              {user?.reviews?.length > 0 ? (
                <VStack spacing={4} align="stretch">
                  {user.reviews.map((review, index) => (
                    <Box key={index} p={4} borderWidth={1} borderRadius="md">
                      <HStack spacing={4} mb={2}>
                        <Avatar size="sm" name={review.reviewer} src={review.reviewerAvatar} />
                        <Box>
                          <Text fontWeight="bold">{review.reviewer}</Text>
                          <Text fontSize="sm" color="gray.600">
                            {new Date(review.date).toLocaleDateString()}
                          </Text>
                        </Box>
                      </HStack>
                      <Text>{review.comment}</Text>
                    </Box>
                  ))}
                </VStack>
              ) : (
                <Text color="gray.600">No reviews yet</Text>
              )}
            </Box>
          </VStack>
        </GridItem>
      </Grid>
    </Container>
  );
};

export default Profile; 