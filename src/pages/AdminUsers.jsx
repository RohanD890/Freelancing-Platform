import React, { useEffect, useState } from 'react';
import { Box, Container, Heading, Table, Thead, Tbody, Tr, Th, Td, Spinner, Text } from '@chakra-ui/react';
import axios from 'axios';

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get('http://localhost:5000/api/users', {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUsers(res.data);
      } catch (err) {
        setError(err.response?.data?.error || err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  return (
    <Box py={12} bg="gray.50" minH="100vh">
      <Container maxW="container.lg">
        <Heading size="lg" mb={8} textAlign="center">Registered Users</Heading>
        {loading ? (
          <Spinner size="xl" />
        ) : error ? (
          <Text color="red.500">{error}</Text>
        ) : (
          <Table variant="simple" bg="white" borderRadius="lg" boxShadow="md">
            <Thead>
              <Tr>
                <Th>Name</Th>
                <Th>Email</Th>
                <Th>Role</Th>
                <Th>Last Login</Th>
              </Tr>
            </Thead>
            <Tbody>
              {users.map(user => (
                <Tr key={user._id}>
                  <Td>{user.name}</Td>
                  <Td>{user.email}</Td>
                  <Td>{user.role}</Td>
                  <Td>{user.lastLogin ? new Date(user.lastLogin).toLocaleString() : 'Never'}</Td>
                </Tr>
              ))}
            </Tbody>
          </Table>
        )}
      </Container>
    </Box>
  );
};

export default AdminUsers; 