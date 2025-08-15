import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Heading,
  Text,
  Image,
  Flex,
  Avatar,
  VStack,
  HStack,
  Button,
  Divider,
  Badge,
  useBreakpointValue,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalCloseButton,
  Input,
  Select,
  useDisclosure,
  Tooltip,
} from '@chakra-ui/react';
import { useParams } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../../firebase';

const LANGUAGES = [
  { code: 'en', label: 'English' },
  { code: 'hi', label: 'Hindi' },
  { code: 'bn', label: 'Bengali' },
  { code: 'ta', label: 'Tamil' },
  { code: 'te', label: 'Telugu' },
  { code: 'fr', label: 'French' },
  { code: 'es', label: 'Spanish' },
  { code: 'de', label: 'German' },
  { code: 'ja', label: 'Japanese' },
  { code: 'zh', label: 'Chinese' },
  { code: 'ru', label: 'Russian' },
  // Add more as needed
];

// Translation pairs for common phrases
const TRANSLATIONS = {
  // Hindi translations
  'hi': {
    'Hello! How can I help you today?': 'नमस्ते! आज मैं आपकी कैसे मदद कर सकता हूँ?',
    'Thank you for your message!': 'आपके संदेश के लिए धन्यवाद!',
    'I am interested in your service': 'मुझे आपकी सेवा में रुचि है',
    'How long will it take?': 'इसमें कितना समय लगेगा?',
    'What is the price?': 'कीमत क्या है?',
    'Do you have any discounts?': 'क्या आपके पास कोई छूट है?',
    'I need more information': 'मुझे अधिक जानकारी की आवश्यकता है',
    'When can you start?': 'आप कब शुरू कर सकते हैं?',
    'Is there a warranty?': 'क्या कोई वारंटी है?',
    'Can we schedule a call?': 'क्या हम एक कॉल शेड्यूल कर सकते हैं?'
  },
  // Bengali translations
  'bn': {
    'Hello! How can I help you today?': 'হ্যালো! আজ আমি আপনাকে কীভাবে সাহায্য করতে পারি?',
    'Thank you for your message!': 'আপনার বার্তার জন্য ধন্যবাদ!',
    'I am interested in your service': 'আমি আপনার পরিষেবাতে আগ্রহী',
    'How long will it take?': 'এটা কতক্ষণ সময় নেবে?'
  },
  // Tamil translations
  'ta': {
    'Hello! How can I help you today?': 'வணக்கம்! இன்று நான் உங்களுக்கு எப்படி உதவ முடியும்?',
    'Thank you for your message!': 'உங்கள் செய்திக்கு நன்றி!'
  },
  // French translations
  'fr': {
    'Hello! How can I help you today?': 'Bonjour! Comment puis-je vous aider aujourd\'hui?',
    'Thank you for your message!': 'Merci pour votre message!',
    'I am interested in your service': 'Je suis intéressé par votre service',
    'How long will it take?': 'Combien de temps cela prendra-t-il?',
    'What is the price?': 'Quel est le prix?'
  },
  // Spanish translations
  'es': {
    'Hello! How can I help you today?': '¡Hola! ¿Cómo puedo ayudarte hoy?',
    'Thank you for your message!': '¡Gracias por tu mensaje!',
    'I am interested in your service': 'Estoy interesado en tu servicio',
    'How long will it take?': '¿Cuánto tiempo tomará?'
  },
  // German translations
  'de': {
    'Hello! How can I help you today?': 'Hallo! Wie kann ich Ihnen heute helfen?',
    'Thank you for your message!': 'Vielen Dank für Ihre Nachricht!'
  }
};

// Enhanced translation function
const translate = async (text, from, to) => {
  // If languages are the same, no translation needed
  if (from === to) return text;
  
  try {
    // Check if we have a direct translation for this phrase
    if (TRANSLATIONS[to] && TRANSLATIONS[to][text]) {
      return TRANSLATIONS[to][text];
    }
    
    // For unknown phrases or languages not in our database
    // We'd typically call a translation API here, but for now we'll simulate it
    const translatedText = await simulateTranslationAPI(text, from, to);
    return translatedText;
  } catch (error) {
    console.error('Translation error:', error);
    // If translation fails, return original with notation
    return `[${to}] ${text}`;
  }
};

// Simulate an external translation API
const simulateTranslationAPI = async (text, from, to) => {
  // In a real implementation, this would be an API call to Google Translate, DeepL, etc.
  // For demo purposes, we'll add a language prefix and some simulated delay
  await new Promise(resolve => setTimeout(resolve, 300)); // Simulate network delay
  
  // Simple word replacements for some common words to simulate translation
  let translatedText = text;
  
  if (to === 'hi') {
    translatedText = translatedText
      .replace(/hello|hi/gi, 'नमस्ते')
      .replace(/thank you|thanks/gi, 'धन्यवाद')
      .replace(/service/gi, 'सेवा')
      .replace(/price/gi, 'कीमत')
      .replace(/help/gi, 'मदद');
  } else if (to === 'fr') {
    translatedText = translatedText
      .replace(/hello|hi/gi, 'bonjour')
      .replace(/thank you|thanks/gi, 'merci')
      .replace(/service/gi, 'service')
      .replace(/price/gi, 'prix')
      .replace(/help/gi, 'aider');
  } else if (to === 'es') {
    translatedText = translatedText
      .replace(/hello|hi/gi, 'hola')
      .replace(/thank you|thanks/gi, 'gracias')
      .replace(/service/gi, 'servicio')
      .replace(/price/gi, 'precio')
      .replace(/help/gi, 'ayuda');
  }
  
  return `[${LANGUAGES.find(lang => lang.code === to)?.label || to}] ${translatedText}`;
};

const GigDetails = () => {
  const { id } = useParams();
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [messages, setMessages] = useState([
    { sender: 'seller', text: 'Hello! How can I help you today?', lang: 'en' },
  ]);
  const [input, setInput] = useState('');
  const [userLang, setUserLang] = useState('hi'); // Default to Hindi for Indian users
  const [sellerLang, setSellerLang] = useState('en'); // Default seller language is English
  const [isHover, setIsHover] = useState(false);
  const [gig, setGig] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isTranslating, setIsTranslating] = useState(false); // Translation state indicator

  useEffect(() => {
    const fetchGig = async () => {
      try {
        const docRef = doc(db, 'gigs', id);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setGig({ id, ...docSnap.data() });
        } else {
          setGig(null);
        }
      } catch (error) {
        setGig(null);
      } finally {
        setLoading(false);
      }
    };
    fetchGig();
  }, [id]);

  const handleSend = async () => {
    if (!input.trim()) return;
    
    setIsTranslating(true);
    try {
      // Store user's original message
      setMessages((msgs) => [
        ...msgs,
        { sender: 'user', text: input, lang: userLang },
      ]);
      
      // Translate user message to seller's language
      const translatedForSeller = await translate(input, userLang, sellerLang);
      
      // Add the translated message to chat
      setMessages((msgs) => [
        ...msgs,
        { sender: 'user->seller', text: translatedForSeller, lang: sellerLang },
      ]);
      
      setInput('');
      
      // Simulate seller reply with delay (more realistic)
      setTimeout(async () => {
        // Define possible seller responses based on message content
        let sellerReply = 'Thank you for your message!';
        
        // Simple logic to generate contextual responses
        const lowerInput = input.toLowerCase();
        if (lowerInput.includes('price') || lowerInput.includes('cost') || lowerInput.includes('how much')) {
          sellerReply = `The price depends on your specific requirements. The base package starts at $${gig?.price || 50}.`;
        } else if (lowerInput.includes('time') || lowerInput.includes('long') || lowerInput.includes('when')) {
          sellerReply = 'I can typically complete this work within 3-5 business days, depending on complexity.';
        } else if (lowerInput.includes('interested')) {
          sellerReply = 'Great! I\'d be happy to work with you. What specific requirements do you have?';
        } else if (lowerInput.includes('call') || lowerInput.includes('schedule') || lowerInput.includes('meet')) {
          sellerReply = 'Yes, we can schedule a call. What time works best for you?';
        }
        
        // Show original seller message in seller's language
        setMessages((msgs) => [
          ...msgs,
          { sender: 'seller', text: sellerReply, lang: sellerLang },
        ]);
        
        // Translate seller's reply to user's language
        const translatedForUser = await translate(sellerReply, sellerLang, userLang);
        
        // Show translated message
        setMessages((msgs) => [
          ...msgs,
          { sender: 'seller->user', text: translatedForUser, lang: userLang },
        ]);
        
        setIsTranslating(false);
      }, 1500);
    } catch (error) {
      console.error('Error in translation process:', error);
      setIsTranslating(false);
      
      // Add error message
      setMessages((msgs) => [
        ...msgs,
        { sender: 'system', text: 'Translation error occurred. Please try again.', lang: userLang },
      ]);
    }
  };

  return (
    <Box bg="#f7f7f7" minH="100vh" py={10}>
      <Container maxW="container.xl">
        {/* Hero Section */}
        <Flex direction={{ base: 'column', md: 'row' }} gap={8}>
          {/* Left: Image and Info */}
          <Box flex={2}>
            {loading ? (
              <Text>Loading...</Text>
            ) : gig ? (
              <>
                <Image
                  src={gig.image || 'https://via.placeholder.com/800x400?text=No+Image+Available'}
                  alt={gig.title || 'Gig'}
                  borderRadius="lg"
                  w="100%"
                  maxH="400px"
                  objectFit="cover"
                  mb={6}
                  boxShadow="lg"
                />
                <Heading size="lg" mb={2}>{gig.title}</Heading>
                <HStack mb={4} spacing={3}>
                  <Avatar src={gig.seller?.avatar} name={gig.seller?.name || 'Seller'} />
                  <VStack align="start" spacing={0}>
                    <Text fontWeight="bold">{gig.seller?.name || 'Unnamed Seller'}</Text>
                    <Text fontSize="sm" color="gray.500">{gig.seller?.level || 'New Seller'}</Text>
                  </VStack>
                  <Badge colorScheme="green">{gig.rating || '0.0'} ★</Badge>
                  <Text fontSize="sm" color="gray.500">({gig.reviews || 0} reviews)</Text>
                </HStack>
                <Divider my={4} />
                <Heading size="md" mb={2}>About This Gig</Heading>
                <Text color="gray.700" mb={4}>{gig.description}</Text>
                <Heading size="sm" mb={2}>What you get:</Heading>
                <VStack align="start" spacing={1} mb={6}>
                  {gig.features && Array.isArray(gig.features) ? (
                    gig.features.map((feature, idx) => (
                      <HStack key={idx}>
                        <Box w={2} h={2} borderRadius="full" bg="green.400" />
                        <Text fontSize="sm">{feature}</Text>
                      </HStack>
                    ))
                  ) : (
                    <Text fontSize="sm" color="gray.500">No features specified for this gig</Text>
                  )}
                </VStack>
                <Divider my={4} />
                <Heading size="sm" mb={2}>About the Seller</Heading>
                <HStack align="start" spacing={4}>
                  <Avatar src={gig.seller?.avatar} name={gig.seller?.name || 'Seller'} size="lg" />
                  <VStack align="start" spacing={1}>
                    <Text fontWeight="bold">{gig.seller?.name || 'Unnamed Seller'}</Text>
                    <Text fontSize="sm" color="gray.500">{gig.seller?.level || 'New Seller'}</Text>
                    <Text fontSize="sm" color="gray.600">{gig.seller?.bio || 'No bio available'}</Text>
                  </VStack>
                </HStack>
              </>
            ) : (
              <Text>Gig not found</Text>
            )}
          </Box>
          {/* Right: Order Box */}
          <Box flex={1} bg="white" borderRadius="lg" boxShadow="md" p={6} alignSelf={{ base: 'stretch', md: 'flex-start' }}>
            <Heading size="md" mb={2}>${gig?.price}</Heading>
            <Text fontSize="sm" color="gray.500" mb={4}>Starting Price</Text>
            <Button colorScheme="green" size="lg" w="full" mb={4}>Order Now</Button>
            <Divider my={4} />
            <Text fontSize="sm" color="gray.600">Contact the seller for custom offers or questions.</Text>
            <Tooltip label="Chat with the seller" hasArrow isOpen={isHover}>
              <Button
                variant="outline"
                colorScheme="gray"
                size="sm"
                mt={3}
                w="full"
                onMouseEnter={() => setIsHover(true)}
                onMouseLeave={() => setIsHover(false)}
                onClick={onOpen}
              >
                Contact Seller
              </Button>
            </Tooltip>
            {/* Chat Modal */}
            <Modal isOpen={isOpen} onClose={onClose} size="lg" isCentered>
              <ModalOverlay />
              <ModalContent>
                <ModalHeader>Chat with {gig?.seller?.name || 'Seller'}</ModalHeader>
                <ModalCloseButton />
                <ModalBody>
                  <Flex direction="column" gap={3}>
                    <Flex justify="space-between" mb={3} align="center" wrap="wrap" gap={2}>
                      {/* User language selection */}
                      <HStack>
                        <Text fontWeight="bold" fontSize="sm">Your Language:</Text>
                        <Select
                          value={userLang}
                          onChange={e => setUserLang(e.target.value)}
                          size="sm"
                          w="auto"
                        >
                          {LANGUAGES.map(lang => (
                            <option key={lang.code} value={lang.code}>{lang.label}</option>
                          ))}
                        </Select>
                      </HStack>
                      
                      {/* Seller language selection */}
                      <HStack>
                        <Text fontWeight="bold" fontSize="sm">Seller's Language:</Text>
                        <Select
                          value={sellerLang}
                          onChange={e => setSellerLang(e.target.value)}
                          size="sm"
                          w="auto"
                        >
                          {LANGUAGES.map(lang => (
                            <option key={lang.code} value={lang.code}>{lang.label}</option>
                          ))}
                        </Select>
                      </HStack>
                    </Flex>
                    
                    {/* Translation info */}
                    <Box bg="green.50" p={2} borderRadius="md" mb={3} borderWidth={1} borderColor="green.200">
                      <Text fontSize="sm">
                        <Text as="span" fontWeight="bold">Automatic Translation:</Text> Messages are translated between {LANGUAGES.find(l => l.code === userLang)?.label || userLang} and {LANGUAGES.find(l => l.code === sellerLang)?.label || sellerLang} in real-time.
                      </Text>
                    </Box>
                    <Box bg="#f7f7f7" borderRadius="md" p={3} minH="180px" maxH="260px" overflowY="auto">
                      <VStack align="stretch" spacing={2}>
                        {messages.map((msg, idx) => {
                          // Determine if this is a translated message
                          const isTranslated = msg.sender === 'user->seller' || msg.sender === 'seller->user';
                          // Determine if this is a user message or a seller message
                          const isUserMessage = msg.sender === 'user' || msg.sender === 'user->seller';
                          
                          return (
                            <Box
                              key={idx}
                              alignSelf={isUserMessage ? 'flex-end' : 'flex-start'}
                              bg={isUserMessage ? 'blue.50' : 'white'}
                              borderRadius="md"
                              px={3}
                              py={2}
                              maxW="80%"
                              position="relative"
                              borderWidth={isTranslated ? 1 : 0}
                              borderColor={isTranslated ? 'green.200' : 'transparent'}
                            >
                              {/* Original message */}
                              <Text fontSize="sm" color="gray.700">{msg.text}</Text>
                              
                              {/* Language indicator */}
                              {isTranslated && (
                                <Text fontSize="xs" color="green.500" mt={1}>
                                  {LANGUAGES.find(l => l.code === msg.lang)?.label || msg.lang}
                                </Text>
                              )}
                            </Box>
                          );
                        })}
                      </VStack>
                    </Box>
                    
                    {/* Quick message templates */}
                    <Box mt={2} mb={2}>
                      <Text fontSize="sm" fontWeight="medium" mb={1}>Quick messages:</Text>
                      <Flex wrap="wrap" gap={2}>
                        <Button size="xs" onClick={() => setInput('I am interested in your service')} colorScheme="gray" variant="outline">
                          I'm interested
                        </Button>
                        <Button size="xs" onClick={() => setInput('How long will it take?')} colorScheme="gray" variant="outline">
                          Timeframe?
                        </Button>
                        <Button size="xs" onClick={() => setInput('What is the price?')} colorScheme="gray" variant="outline">
                          Price?
                        </Button>
                        <Button size="xs" onClick={() => setInput('Can we schedule a call?')} colorScheme="gray" variant="outline">
                          Schedule call
                        </Button>
                      </Flex>
                    </Box>
                    
                    <HStack mt={2}>
                      <Input
                        placeholder="Type your message..."
                        value={input}
                        onChange={e => setInput(e.target.value)}
                        onKeyDown={e => e.key === 'Enter' && !isTranslating && handleSend()}
                        isDisabled={isTranslating}
                      />
                      <Button 
                        colorScheme="blue" 
                        onClick={handleSend} 
                        isLoading={isTranslating}
                        loadingText="Translating"
                        isDisabled={isTranslating || !input.trim()}
                      >
                        Send
                      </Button>
                    </HStack>
                  </Flex>
                </ModalBody>
              </ModalContent>
            </Modal>
          </Box>
        </Flex>
      </Container>
    </Box>
  );
};

export default GigDetails; 