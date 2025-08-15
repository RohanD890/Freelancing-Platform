import React, { useEffect } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useAuthState } from 'react-firebase-hooks/auth';
import { auth } from '../../firebase';
import { Spinner, Center, useToast } from '@chakra-ui/react';
import { useAuth } from '../../contexts/AuthContext';

const PrivateRoute = ({ children }) => {
  const [user, loading] = useAuthState(auth);
  const { openAuthPopup } = useAuth();
  const navigate = useNavigate();
  const toast = useToast();

  useEffect(() => {
    if (!loading && !user) {
      // Show toast and auth popup instead of immediately redirecting
      toast({
        title: 'Authentication Required',
        description: 'Please login or sign up to access this feature',
        status: 'info',
        duration: 5000,
        isClosable: true
      });
      
      // Open auth popup to give user login/signup options
      openAuthPopup();
      
      // Navigate to home page instead of login page
      navigate('/');
    }
  }, [loading, user, openAuthPopup, navigate, toast]);

  if (loading) {
    return (
      <Center h="100vh">
        <Spinner size="xl" color="#1dbf73" thickness="4px" />
      </Center>
    );
  }

  return user ? children : <Navigate to="/" />;
};

export default PrivateRoute;