import {useState} from 'react'
import './App.css'
import {Box, ChakraProvider, defaultSystem} from '@chakra-ui/react';
import Login from './components/Login';
import Dashboard from './views/Dashboard';
import {logout} from './api';

function App() {
  const [user, setUser] = useState(null);

  const handleLogout = () => {
    logout();
    setUser(null);
  }

  return (
    <ChakraProvider value={defaultSystem}>
      <Box minH="100vh" bg="gray.50" color="gray.900">
        {!user ? (
          <Login onLoginSuccess={(userData) => setUser(userData)} />
        ) : (
          <Dashboard user={user} onLogout={handleLogout} />
        )}
      </Box>
    </ChakraProvider>
  )
}

export default App
