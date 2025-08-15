import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate, Outlet, useLocation } from 'react-router-dom';
import { 
  Menu, 
  MenuButton, 
  MenuList, 
  MenuItem, 
  Avatar, 
  Button, 
  useDisclosure,
  Container,
  Box
} from '@chakra-ui/react';
import { useAuthState } from 'react-firebase-hooks/auth';
import { useDispatch } from 'react-redux';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import AuthPopup from './components/auth/AuthPopup';
import { auth } from './firebase';
import { setUser } from './store/slices/authSlice';

// Components
import Navbar from './components/layout/Navbar';
import Home from './pages/Home';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import Messages from './pages/Messages';
import CreateJob from './pages/CreateJob';
import JobDetails from './pages/JobDetails';
import Jobs from './pages/Jobs';
import Explore from './pages/Explore';
import Categories from './pages/categories/Categories';
import GigListings from './pages/gigs/GigListings';
import PrivateRoute from './components/routing/PrivateRoute';
import CategoryGigs from './pages/categories/CategoryGigs';
import GenerateGig from './pages/GenerateGig';
import AdminUsers from './pages/AdminUsers';
import GigDetails from './pages/gigs/GigDetails';
import JobPage from './pages/JobPage';
import SimpleJobPage from './pages/SimpleJobPage';
import JobBoardPage from './pages/JobBoardPage';
import ClientDashboard from './pages/ClientDashboard';
import FreelancerDashboard from './pages/FreelancerDashboard';



function AppContent() {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const { user, loading, showAuthPopup, openAuthPopup, closeAuthPopup } = useAuth();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  
  // Sync Firebase auth user with Redux
  useEffect(() => {
    if (user) {
      dispatch(setUser({
        uid: user.uid,
        email: user.email,
        name: user.displayName,
        avatar: user.photoURL
      }));
    }
  }, [user, dispatch]);
  
  // Only show Create Gig button on the gigs page
  const showCreateGigButton = location.pathname === '/gigs';

  return (
    <>
      <Navbar />
      
      {user && showCreateGigButton && (
        <Button
          onClick={onOpen}
          position="fixed"
          bottom={4}
          right={4}
          colorScheme="green"
          size="lg"
          borderRadius="full"
          boxShadow="lg"
          zIndex={1000}
        >
          + Create Gig
        </Button>
      )}

      <GenerateGig isOpen={isOpen} onClose={onClose} />

      <Menu>
        <MenuButton 
          as={Avatar} 
          size="sm" 
          name={user ? user.displayName || 'User' : 'Guest'} 
          src={user ? user.photoURL : 'https://bit.ly/broken-link'} 
          cursor="pointer" 
          position="fixed"
          top={4}
          right={4}
        />
        <MenuList>
          {user ? (
            <>
              <MenuItem onClick={() => navigate('/profile')}>Profile</MenuItem>
              <MenuItem onClick={() => auth.signOut()}>Logout</MenuItem>
            </>
          ) : (
            <>
              <MenuItem onClick={() => navigate('/login')}>Login</MenuItem>
              <MenuItem onClick={() => navigate('/register')}>Register</MenuItem>
            </>
          )}
        </MenuList>
      </Menu>

      <Box w="100%">
        <Outlet />
      </Box>

      {/* Auth Popup */}
      <AuthPopup isOpen={showAuthPopup} onClose={closeAuthPopup} />
    </>
  );
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          <Route element={<AppContent />}>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/jobs" element={<Jobs />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/gigs" element={<GigListings />} />
          <Route path="/categories/:slug" element={<CategoryGigs />} />
          <Route path="/gigs/:id" element={<GigDetails />} />
          <Route path="/jobs/:id" element={<JobDetails />} />
          <Route path="/job-page" element={<SimpleJobPage />} />
          <Route path="/job-board" element={<JobBoardPage />} />
          <Route path="/admin/users" element={<AdminUsers />} />
          
          <Route
            path="/dashboard"
            element={
              <PrivateRoute>
                <Dashboard />
              </PrivateRoute>
            }
          />
          <Route
            path="/dashboard/client"
            element={
              <PrivateRoute>
                <ClientDashboard />
              </PrivateRoute>
            }
          />
          <Route
            path="/dashboard/freelancer"
            element={
              <PrivateRoute>
                <FreelancerDashboard />
              </PrivateRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <PrivateRoute>
                <Profile />
              </PrivateRoute>
            }
          />
          <Route
            path="/messages"
            element={
              <PrivateRoute>
                <Messages />
              </PrivateRoute>
            }
          />
          <Route
            path="/jobs/create"
            element={
              <PrivateRoute>
                <CreateJob />
              </PrivateRoute>
            }
          />
        </Route>
        </Routes>
      </AuthProvider>
    </Router>
  );
};

export default App; 