import React, { useState, useEffect } from 'react';
import {
  Box,
  Button,
  FormControl,
  FormLabel,
  Input,
  VStack,
  Textarea,
  useToast,
  Container,
  Heading,
  Text,
  Image,
  SimpleGrid,
  IconButton,
  Progress,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalCloseButton,
  ModalBody,
  ModalFooter,
  Select,
  HStack,
  Spinner,
  Tooltip,
  Flex,
} from '@chakra-ui/react';
import { useNavigate } from 'react-router-dom';
import { useAuthState } from 'react-firebase-hooks/auth';
import { auth, db, storage } from '../firebase';
import { collection, addDoc, doc, setDoc } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { DeleteIcon, AddIcon } from '@chakra-ui/icons';
import { FaMagic, FaImage, FaRedo } from 'react-icons/fa';

const categories = [
  'Graphics & Design',
  'Digital Marketing',
  'Writing & Translation',
  'Video & Animation',
  'Music & Audio',
  'Programming & Tech',
  'Business',
  'Lifestyle',
  'AI Services'
];

const GenerateGig = ({ isOpen, onClose }) => {
  const [user, , isAuthLoading] = useAuthState(auth);
  const navigate = useNavigate();
  const toast = useToast();

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    price: '',
  });

  const [images, setImages] = useState([]);
  const [uploadProgress, setUploadProgress] = useState({});
  const [loading, setLoading] = useState(false);
  const [previewImages, setPreviewImages] = useState([]);
  const [isGeneratingDescription, setIsGeneratingDescription] = useState(false);
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);
  
  // Function to generate description based on title and category
  const generateDescription = async () => {
    if (!formData.title) {
      toast({
        title: 'Title Required',
        description: 'Please enter a gig title first',
        status: 'warning',
        duration: 3000,
        isClosable: true,
      });
      return;
    }
    
    setIsGeneratingDescription(true);
    
    try {
      // Generate description based on title and category
      const category = formData.category || 'general';
      const title = formData.title;
      
      // Template-based description generation (no API call needed)
      const templates = {
        'Graphics & Design': `I will create professional ${title.toLowerCase()} with attention to detail and quick turnaround times. My design services include:

• High-quality, custom designs tailored to your needs
• Unlimited revisions until you're completely satisfied
• Source files included in the final delivery
• Fast communication and professional service

With years of experience in graphic design, I ensure that your project will stand out from the competition. Whether you need something simple or complex, I'm here to bring your vision to life.

Contact me today to discuss your project requirements!`,
        
        'Digital Marketing': `I will provide expert ${title.toLowerCase()} services to help grow your business. My marketing approach includes:

• Data-driven strategies tailored to your target audience
• Regular performance reports and analytics
• Optimization based on real-time results
• Transparent communication throughout the process

As a digital marketing specialist, I focus on delivering measurable results that impact your bottom line. My proven methods have helped businesses of all sizes achieve their marketing goals.

Let's discuss how I can help you reach your marketing objectives!`,
        
        'Writing & Translation': `I will deliver exceptional ${title.toLowerCase()} content that engages your audience. My writing services include:

• Well-researched, original content tailored to your needs
• SEO optimization for better visibility
• Clear and compelling messaging that resonates with readers
• Professional editing and proofreading

With my background in professional writing, I create content that effectively communicates your message while maintaining your brand voice. Whether you need blog posts, website copy, or marketing materials, I deliver quality work on time.

Contact me to discuss your content needs!`,
        
        'Programming & Tech': `I will develop high-quality ${title.toLowerCase()} solutions tailored to your specific requirements. My development services include:

• Clean, efficient, and well-documented code
• Regular updates on project progress
• Thorough testing and debugging
• Post-delivery support and maintenance options

As an experienced developer, I focus on creating reliable and scalable solutions that meet your business needs. I stay current with the latest technologies to ensure your project uses the best tools for the job.

Let's discuss your project requirements and create the perfect solution for you!`,
        
        'Video & Animation': `I will create stunning ${title.toLowerCase()} that captivates your audience. My video services include:

• High-definition video production with professional editing
• Custom animations and visual effects
• Background music and sound design options
• Multiple revisions to ensure your complete satisfaction

With my expertise in video production, I deliver engaging content that helps you connect with your audience. From concept to final delivery, I ensure a smooth process and exceptional results.

Contact me to bring your video vision to life!`,
        
        'Music & Audio': `I will produce professional ${title.toLowerCase()} that meets your exact specifications. My audio services include:

• High-quality recording and mixing
• Custom composition and arrangement
• Professional voice-over and narration options
• Royalty-free music selection assistance

With my background in audio production, I deliver polished sound that enhances your project. Whether you need music, sound effects, or voice work, I provide the perfect audio solution.

Let's discuss your audio needs and create something amazing together!`
      };
      
      // Default template for categories not specifically covered
      const defaultTemplate = `I will provide professional ${title.toLowerCase()} services tailored to your specific needs. My services include:

• High-quality work delivered on time
• Clear communication throughout the project
• Revisions to ensure your complete satisfaction
• Attention to detail and commitment to excellence

With my experience and expertise, I deliver results that exceed expectations. I take pride in providing outstanding service and building long-term client relationships.

Contact me today to discuss how I can help with your project!`;
      
      // Get the appropriate template or use the default
      const generatedDescription = templates[category] || defaultTemplate;
      
      // Update form data with the generated description
      setFormData(prev => ({
        ...prev,
        description: generatedDescription
      }));
      
      toast({
        title: 'Description Generated',
        description: 'A description has been created based on your title',
        status: 'success',
        duration: 3000,
        isClosable: true,
      });
    } catch (error) {
      console.error('Error generating description:', error);
      toast({
        title: 'Generation Failed',
        description: 'Could not generate description. Please try again.',
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
    } finally {
      setIsGeneratingDescription(false);
    }
  };
  
  // Function to generate an image based on title and category
  const generateImage = async () => {
    if (!formData.title) {
      toast({
        title: 'Title Required',
        description: 'Please enter a gig title first',
        status: 'warning',
        duration: 3000,
        isClosable: true,
      });
      return;
    }
    
    setIsGeneratingImage(true);
    
    try {
      // Using Unsplash API for free stock images
      // This is a simple implementation that doesn't require API keys
      const category = formData.category || 'business';
      const searchTerm = `${formData.title} ${category}`.trim();
      
      // Create a list of relevant Unsplash images based on common categories
      const unsplashImages = {
        'Graphics & Design': [
          'https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=800&auto=format&fit=crop',
          'https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=800&auto=format&fit=crop',
          'https://images.unsplash.com/photo-1572044162444-ad60f128bdea?q=80&w=800&auto=format&fit=crop'
        ],
        'Digital Marketing': [
          'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop',
          'https://images.unsplash.com/photo-1533750349088-cd871a92f312?q=80&w=800&auto=format&fit=crop',
          'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=800&auto=format&fit=crop'
        ],
        'Writing & Translation': [
          'https://images.unsplash.com/photo-1455390582262-044cdead277a?q=80&w=800&auto=format&fit=crop',
          'https://images.unsplash.com/photo-1518932945647-7a1c969f8be2?q=80&w=800&auto=format&fit=crop',
          'https://images.unsplash.com/photo-1456324504439-367cee3b3c32?q=80&w=800&auto=format&fit=crop'
        ],
        'Programming & Tech': [
          'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=800&auto=format&fit=crop',
          'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800&auto=format&fit=crop',
          'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=800&auto=format&fit=crop'
        ],
        'Video & Animation': [
          'https://images.unsplash.com/photo-1536240478700-b869070f9279?q=80&w=800&auto=format&fit=crop',
          'https://images.unsplash.com/photo-1574717024453-354056adc482?q=80&w=800&auto=format&fit=crop',
          'https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?q=80&w=800&auto=format&fit=crop'
        ],
        'Music & Audio': [
          'https://images.unsplash.com/photo-1511379938547-c1f69419868d?q=80&w=800&auto=format&fit=crop',
          'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=800&auto=format&fit=crop',
          'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=800&auto=format&fit=crop'
        ],
        'Business': [
          'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=800&auto=format&fit=crop',
          'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop',
          'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=800&auto=format&fit=crop'
        ],
        'Lifestyle': [
          'https://images.unsplash.com/photo-1469571486292-b53601020a8f?q=80&w=800&auto=format&fit=crop',
          'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=800&auto=format&fit=crop',
          'https://images.unsplash.com/photo-1511988617509-a57c8a288659?q=80&w=800&auto=format&fit=crop'
        ],
        'AI Services': [
          'https://images.unsplash.com/photo-1677442135968-6d89469c5d39?q=80&w=800&auto=format&fit=crop',
          'https://images.unsplash.com/photo-1680169291866-5f4e47b0c1e5?q=80&w=800&auto=format&fit=crop',
          'https://images.unsplash.com/photo-1676299081867-4078c0f2f32e?q=80&w=800&auto=format&fit=crop'
        ]
      };
      
      // Default images for categories not specifically covered
      const defaultImages = [
        'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=800&auto=format&fit=crop'
      ];
      
      // Get the appropriate images or use the default ones
      const categoryImages = unsplashImages[category] || defaultImages;
      
      // Randomly select one image from the category
      const randomIndex = Math.floor(Math.random() * categoryImages.length);
      const selectedImage = categoryImages[randomIndex];
      
      // Create a file object from the image URL
      const response = await fetch(selectedImage);
      const blob = await response.blob();
      const file = new File([blob], `generated-image-${Date.now()}.jpg`, { type: 'image/jpeg' });
      
      // Create a preview URL for the file
      const previewUrl = URL.createObjectURL(file);
      
      // Add the generated image to the preview images and files
      setPreviewImages([...previewImages, { file, preview: previewUrl }]);
      setImages([...images, file]);
      
      toast({
        title: 'Image Generated',
        description: 'An image has been generated based on your gig',
        status: 'success',
        duration: 3000,
        isClosable: true,
      });
    } catch (error) {
      console.error('Error generating image:', error);
      toast({
        title: 'Image Generation Failed',
        description: 'Could not generate image. Please try again or upload your own.',
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
    } finally {
      setIsGeneratingImage(false);
    }
  };

  useEffect(() => {
    // Instead of automatically redirecting, we'll show the auth popup through the modal
    // This allows users to choose between login and signup
    if (!isAuthLoading && !user) {
      toast({
        title: 'Authentication required',
        description: 'Please login or sign up to create a gig',
        status: 'info',
        duration: 5000,
        isClosable: true
      });
      // Close this modal and let the auth popup handle it
      onClose();
    }
  }, [user, isAuthLoading, navigate, toast, onClose]);

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    
    // Preview images
    const newPreviewImages = files.map(file => ({
      file,
      preview: URL.createObjectURL(file)
    }));
    
    setPreviewImages([...previewImages, ...newPreviewImages]);
    setImages([...images, ...files]);
  };

  const handleRemoveImage = (index) => {
    const newImages = [...images];
    const newPreviewImages = [...previewImages];
    
    // Revoke object URL to prevent memory leaks
    URL.revokeObjectURL(previewImages[index].preview);
    
    newImages.splice(index, 1);
    newPreviewImages.splice(index, 1);
    
    setImages(newImages);
    setPreviewImages(newPreviewImages);
    setUploadProgress(prev => {
      const newProgress = { ...prev };
      delete newProgress[index];
      return newProgress;
    });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!user) {
      toast({
        title: 'Authentication Required',
        description: 'Please login or sign up to create a gig',
        status: 'info',
        duration: 5000,
        isClosable: true,
      });
      // Close this modal to let user authenticate
      onClose();
      return;
    }

    // Validate form data
    if (!formData.title || !formData.description || !formData.category || !formData.price) {
      toast({
        title: 'Missing Information',
        description: 'Please fill in all required fields',
        status: 'warning',
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    try {
      setLoading(true);
      
      // Use placeholder images if no images are uploaded
      let imageUrls = [];
      
      // If we have images, use them; otherwise use a placeholder
      if (images.length > 0) {
        // For simplicity, we'll just use the preview URLs directly
        // In a production app, you would upload these to Firebase Storage
        imageUrls = previewImages.map(img => img.preview);
      } else {
        // Fallback to placeholder image
        imageUrls = ['https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=500&h=350'];
      }
      
      // Create gig document with all required data
      const gigData = {
        title: formData.title.trim(),
        description: formData.description.trim(),
        category: formData.category,
        price: Number(formData.price),
        userId: user.uid,
        createdAt: new Date(),
        image: imageUrls[0], // Primary image
        images: imageUrls, // All images
        status: 'active',
        tags: formData.title.split(' ')
          .filter(word => word.length > 3)
          .slice(0, 5).length > 0 
            ? formData.title.split(' ').filter(word => word.length > 3).slice(0, 5) 
            : ['freelance'],
        seller: {
          id: user.uid,
          name: user.displayName || 'Anonymous',
          email: user.email || '',
          avatar: user.photoURL || 'https://bit.ly/broken-link',
          level: 'New Seller'
        },
        rating: 5.0,
        reviews: 0,
        deliveryTime: 3
      };
      
      // Add the document to Firestore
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

      // Cleanup and reset
      previewImages.forEach(img => URL.revokeObjectURL(img.preview));
      setFormData({ title: '', description: '', category: '', price: '' });
      setImages([]);
      setPreviewImages([]);
      setUploadProgress({});
      
      // Close modal and navigate
      onClose();
      
      // Use navigate instead of window.location for better React integration
      navigate('/gigs');
    } catch (error) {
      console.error('Error creating gig:', error);
      toast({
        title: 'Error',
        description: error.message || 'Failed to create gig',
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="xl">
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>Create a New Gig</ModalHeader>
        <ModalCloseButton />
        <ModalBody pb={6}>
          <VStack spacing={6} align="stretch">
            <form onSubmit={handleSubmit}>
              <VStack spacing={4} align="stretch">
                <FormControl isRequired mb={4}>
                  <FormLabel>Title</FormLabel>
                  <Input
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    placeholder="I will create..."
                  />
                </FormControl>

                <FormControl isRequired mb={4}>
                  <FormLabel>Description</FormLabel>
                  <HStack mb={2}>
                    <Tooltip label="Auto-generate description based on title">
                      <Button 
                        leftIcon={<FaMagic />} 
                        colorScheme="purple" 
                        size="sm" 
                        onClick={generateDescription}
                        isLoading={isGeneratingDescription}
                        loadingText="Generating"
                      >
                        Auto-Generate Description
                      </Button>
                    </Tooltip>
                  </HStack>
                  <Textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    placeholder="Describe your service in detail..."
                    minH="200px"
                  />
                </FormControl>

                <FormControl isRequired mb={4}>
                  <FormLabel>Category</FormLabel>
                  <Select
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    placeholder="Select category"
                  >
                    {categories.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </Select>
                </FormControl>

                <FormControl isRequired mb={4}>
                  <FormLabel>Price ($)</FormLabel>
                  <Input
                    name="price"
                    type="number"
                    value={formData.price}
                    onChange={handleInputChange}
                    placeholder="Enter your price"
                  />
                </FormControl>

                <FormControl mb={4}>
                  <FormLabel>Images</FormLabel>
                  <HStack mb={2} spacing={2}>
                    <Tooltip label="Upload your own images">
                      <Button
                        as="label"
                        htmlFor="image-upload"
                        cursor="pointer"
                        leftIcon={<AddIcon />}
                        colorScheme="blue"
                        size="sm"
                      >
                        Upload Images
                      </Button>
                    </Tooltip>
                    <Input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handleImageUpload}
                      hidden
                      id="image-upload"
                    />
                    
                    <Tooltip label="Auto-generate image based on title and category">
                      <Button 
                        leftIcon={<FaImage />} 
                        colorScheme="teal" 
                        size="sm" 
                        onClick={generateImage}
                        isLoading={isGeneratingImage}
                        loadingText="Generating"
                      >
                        Auto-Generate Image
                      </Button>
                    </Tooltip>
                  </HStack>

                  <SimpleGrid columns={[2, 3, 4]} spacing={4} mt={4}>
                    {previewImages.map((img, index) => (
                      <Box key={index} position="relative">
                        <Image
                          src={img.preview}
                          alt={`Preview ${index + 1}`}
                          borderRadius="md"
                          objectFit="cover"
                          w="full"
                          h="150px"
                        />
                        {uploadProgress[index] !== undefined && uploadProgress[index] < 100 && (
                          <Progress
                            value={uploadProgress[index]}
                            size="xs"
                            position="absolute"
                            bottom={0}
                            left={0}
                            right={0}
                          />
                        )}
                        <IconButton
                          icon={<DeleteIcon />}
                          size="sm"
                          colorScheme="red"
                          position="absolute"
                          top={2}
                          right={2}
                          onClick={() => handleRemoveImage(index)}
                        />
                      </Box>
                    ))}
                  </SimpleGrid>
                </FormControl>

                <Button
                  type="submit"
                  colorScheme="blue"
                  isLoading={loading}
                  loadingText="Creating..."
                  mt={4}
                  isDisabled={!formData.title || !formData.description || !formData.category || !formData.price}
                >
                  Create Gig
                </Button>
              </VStack>
            </form>
          </VStack>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
};

export default GenerateGig;
