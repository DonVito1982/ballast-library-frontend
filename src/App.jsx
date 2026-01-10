import {useEffect, useState} from 'react'
import './App.css'
import {Box, ChakraProvider, defaultSystem} from '@chakra-ui/react';
import Dashboard from './views/Dashboard';
import {logout} from './api';
import AuthPage from './components/AuthPage';

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      const storedUser = JSON.parse(localStorage.getItem("user"));
      setUser(storedUser);
    }
  }, []);

  const handleLogout = () => {
    logout();
    setUser(null);
  }

  return (
    <ChakraProvider value={defaultSystem}>
      <Box minH="100vh" bg="gray.50" color="gray.900">
        {!user ? (
          <AuthPage onLoginSuccess={(userData) => setUser(userData)} />
        ) : (
          <Dashboard user={user} onLogout={handleLogout} />
        )}
      </Box>
    </ChakraProvider>
  )
}

export default App
