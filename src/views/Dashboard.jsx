import { Flex, Box, Heading, Button, Spacer, Text } from "@chakra-ui/react";
import { LogOut } from "lucide-react";
import LibrarianView from "./Librarian";

const Dashboard = ({ user, onLogout }) => {
  return (
    <Box minH="100vh">
      {/* Barra de Navegación Superior */}
      <Flex 
        as="nav" 
        align="center" 
        justify="space-between" 
        wrap="wrap" 
        padding="1.5rem" 
        bg="blue.800" 
        color="white"
        shadow="md"
      >
        <Flex align="center" mr={5}>
          <Heading size="md" letterSpacing={"tighter"}>
            Biblioteca | Panel de {user.role === 'librarian' ? 'Librarian' : 'Miembro'}
          </Heading>
        </Flex>

        <Spacer />

        <Box display="flex" alignItems="center" gap={4}>
          <Text display={{ base: "none", md: "block" }}>
            Hola, <b>{user.first_name}</b>
          </Text>
          
          <Button 
            colorPalette="red" 
            variant="ghost" 
            size="sm"
            onClick={onLogout} // Esta función viene desde App.jsx
            leftIcon={<LogOut size={16} />}
            _hover={{ bg: "red.600", color: "white" }}
          >
            Cerrar Sesión
          </Button>
        </Box>
      </Flex>

      {/* Contenido Principal */}
      <Box p={{ base: 4, md: 10 }}>
        {user.role === "librarian" ? (
          <LibrarianView />
        ) : (
          <Box>Vista de Miembro</Box>
        )}
      </Box>
    </Box>
  );
};

export default Dashboard;
