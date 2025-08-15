import React, { useState, useEffect, useRef } from 'react';
import {
  Box, Container, Heading, VStack, HStack, Input, IconButton, Text, Select, Flex, Avatar, Spinner
} from '@chakra-ui/react';
import { FaPaperPlane } from 'react-icons/fa';
import { db } from '../firebase';
import { collection, addDoc, query, orderBy, onSnapshot } from 'firebase/firestore';

const users = [
  { id: '1', name: 'Alice', avatar: 'https://randomuser.me/api/portraits/women/44.jpg' },
  { id: '2', name: 'Bob', avatar: 'https://randomuser.me/api/portraits/men/32.jpg' },
];

const translateText = async (text, targetLang) => {
  if (targetLang === 'en') return text;
  const res = await fetch('https://libretranslate.de/translate', {
    method: 'POST',
    body: JSON.stringify({
      q: text,
      source: 'en',
      target: targetLang,
      format: 'text'
    }),
    headers: { 'Content-Type': 'application/json' }
  });
  const data = await res.json();
  return data.translatedText || text;
};

const Messages = () => {
  const [selectedUser, setSelectedUser] = useState(users[0]);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [language, setLanguage] = useState('en');
  const [loading, setLoading] = useState(false);
  const chatBottomRef = useRef(null);

  // Real-time Firestore listener
  useEffect(() => {
    const q = query(collection(db, 'messages'), orderBy('timestamp'));
    const unsub = onSnapshot(q, (snapshot) => {
      setMessages(snapshot.docs.map(doc => doc.data()));
    });
    return () => unsub();
  }, []);

  useEffect(() => {
    if (chatBottomRef.current) {
      chatBottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;
    setLoading(true);
    const translated = await translateText(input, language);
    await addDoc(collection(db, 'messages'), {
      from: 'me',
      to: selectedUser.id,
      text: translated,
      timestamp: new Date()
    });
    setInput('');
    setLoading(false);
  };

  return (
    <Box minH="100vh" bgGradient="linear(to-br, #f7f7f7, #e5f5ec, #f0f9ff)">
      <Container maxW="container.xl" py={8}>
        <Flex direction={{ base: 'column', md: 'row' }} gap={8}>
          {/* Sidebar: Users */}
          <Box w={{ base: '100%', md: '320px' }} bg="white" borderRadius="2xl" boxShadow="md" p={4} mb={{ base: 6, md: 0 }}>
            <Heading size="md" mb={4}>Chats</Heading>
            <VStack align="stretch" spacing={2}>
              {users.map(user => (
                <Flex
                  key={user.id}
                  align="center"
                  p={3}
                  borderRadius="lg"
                  bg={selectedUser.id === user.id ? 'teal.50' : 'transparent'}
                  _hover={{ bg: 'teal.100', cursor: 'pointer' }}
                  onClick={() => setSelectedUser(user)}
                  gap={3}
                >
                  <Avatar src={user.avatar} name={user.name} size="md" />
                  <Text fontWeight="bold">{user.name}</Text>
                </Flex>
              ))}
            </VStack>
          </Box>
          {/* Main Chat Area */}
          <Box flex={1} bg="white" borderRadius="2xl" boxShadow="md" p={0} display="flex" flexDirection="column" minH="500px">
            <Flex align="center" borderBottom="1px solid #eee" p={4} gap={3}>
              <Avatar src={selectedUser.avatar} name={selectedUser.name} size="md" />
              <Text fontWeight="bold">{selectedUser.name}</Text>
              <Select
                w="auto"
                value={language}
                onChange={e => setLanguage(e.target.value)}
                size="sm"
                maxW="150px"
                ml="auto"
              >
                <option value="en">English</option>
                <option value="hi">Hindi</option>
                <option value="bn">Bengali</option>
                <option value="te">Telugu</option>
                <option value="mr">Marathi</option>
                <option value="ta">Tamil</option>
                <option value="ur">Urdu</option>
                <option value="gu">Gujarati</option>
                <option value="kn">Kannada</option>
                <option value="ml">Malayalam</option>
                <option value="pa">Punjabi</option>
                <option value="or">Odia</option>
                <option value="as">Assamese</option>
                <option value="sa">Sanskrit</option>
                <option value="sd">Sindhi</option>
                <option value="ks">Kashmiri</option>
                <option value="ne">Nepali</option>
                <option value="es">Spanish</option>
                <option value="fr">French</option>
                <option value="de">German</option>
                <option value="zh">Chinese</option>
              </Select>
            </Flex>
            <Box flex={1} px={4} py={2} overflowY="auto">
              <VStack align="stretch" spacing={3}>
                {messages
                  .filter(msg => msg.to === selectedUser.id || msg.from === selectedUser.id)
                  .map((msg, idx) => (
                  <Flex key={idx} justify={msg.from === 'me' ? 'flex-end' : 'flex-start'}>
                    <Box
                      bg={msg.from === 'me' ? 'teal.100' : 'gray.100'}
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
                <div ref={chatBottomRef} />
              </VStack>
            </Box>
            <Box p={4} borderTop="1px solid #eee" bg="white">
              <HStack as="form" onSubmit={e => { e.preventDefault(); handleSend(); }} spacing={2}>
                <Input
                  placeholder="Type your message..."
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
                {loading && <Spinner size="sm" color="teal.500" />}
              </HStack>
            </Box>
          </Box>
        </Flex>
      </Container>
    </Box>
  );
};

export default Messages; 