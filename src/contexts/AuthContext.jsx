import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuthState } from 'react-firebase-hooks/auth';
import { auth } from '../firebase';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, loading] = useAuthState(auth);
  const [showAuthPopup, setShowAuthPopup] = useState(false);
  
  // Function to show the auth popup
  const openAuthPopup = () => {
    setShowAuthPopup(true);
  };

  // Function to hide the auth popup
  const closeAuthPopup = () => {
    setShowAuthPopup(false);
  };

  // This effect has been removed to prevent automatic display of login popup on startup
  // The auth popup can still be manually triggered with openAuthPopup()

  // Authentication context values
  const authContextValue = {
    user,
    loading,
    isAuthenticated: !!user,
    showAuthPopup,
    openAuthPopup,
    closeAuthPopup
  };

  return (
    <AuthContext.Provider value={authContextValue}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
