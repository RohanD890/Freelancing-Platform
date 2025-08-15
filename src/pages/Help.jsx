import React, { useState, useRef, useEffect } from 'react';
import {
  Box, Container, Heading, VStack, HStack, Input, IconButton, Text, Spinner, useToast, Flex
} from '@chakra-ui/react';
import { FaPaperPlane } from 'react-icons/fa';

const COHERE_API_KEY = undefined; // Add your Cohere API key here if you have one

const fetchAnswer = async (question) => {
  // Use Cohere's free API for demo (https://docs.cohere.com/docs/generate)
  // If you have an OpenAI key, you can swap this out
  if (!COHERE_API_KEY) {
    // Fallback: simple hardcoded answer for demo
    return "Sorry, the help bot is not connected to a real API. Please add your Cohere or OpenAI API key.";
  }
  const response = await fetch('https://api.cohere.ai/v1/generate', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${COHERE_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'command',
      prompt: `You are a helpful assistant for a freelance platform website. Answer the following user question:

${question}
`,
      max_tokens: 80,
      temperature: 0.7,
    }),
  });
  const data = await response.json();
  return data.generations?.[0]?.text?.trim() || 'Sorry, I could not generate an answer.';
};

const Help = () => {
  const [messages, setMessages] = useState([
    { from: 'bot', text: 'Hi! I am your help assistant. Ask me anything about the website.' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const chatBottomRef = useRef(null);
  const toast = useToast();

  useEffect(() => {
    if (chatBottomRef.current) {
      chatBottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;
    setMessages(prev => [...prev, { from: 'user', text: input }]);
    setLoading(true);
    setInput('');
    try {
      const answer = await fetchAnswer(input);
      setMessages(prev => [...prev, { from: 'bot', text: answer }]);
    } catch (err) {
      toast({ title: 'Error', description: 'Failed to get answer.', status: 'error' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box minH="100vh" bgGradient="linear(to-br, #f7f7f7, #e5f5ec, #f0f9ff)">
      <Container maxW="container.md" py={12}>
        <Heading mb={8} textAlign="center" color="teal.600">Help & Suggestions</Heading>
        <Box bg="white" borderRadius="2xl" boxShadow="md" p={0} display="flex" flexDirection="column" minH="500px">
          {/* Chat Messages */}
          <Box flex={1} px={4} py={4} overflowY="auto" maxH="400px">
            <VStack align="stretch" spacing={3}>
              {messages.map((msg, idx) => (
                <Flex key={idx} justify={msg.from === 'user' ? 'flex-end' : 'flex-start'}>
                  <Box
                    bg={msg.from === 'user' ? 'teal.100' : 'gray.100'}
                    color="black"
                    px={4}
                    py={2}
                    borderRadius="xl"
                    maxW="70%"
                    fontSize="md"
                    boxShadow="sm"
                  >
                    {msg.text}
                  </Box>
                </Flex>
              ))}
              {loading && (
                <Flex justify="flex-start"><Spinner size="sm" color="teal.500" /></Flex>
              )}
              <div ref={chatBottomRef} />
            </VStack>
          </Box>
          {/* Chat Input */}
          <Box p={4} borderTop="1px solid #eee" bg="white">
            <HStack as="form" onSubmit={e => { e.preventDefault(); handleSend(); }} spacing={2}>
              <Input
                placeholder="Ask a question about the website..."
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); handleSend(); } }}
                bg="gray.50"
              />
              <IconButton
                icon={<FaPaperPlane />}
                colorScheme="teal"
                aria-label="Send"
                onClick={handleSend}
                type="submit"
                isRound
                isDisabled={loading}
              />
            </HStack>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Help; 