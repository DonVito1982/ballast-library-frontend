import { Flex, Box, Heading, Button, Spacer, Text } from "@chakra-ui/react";
import { LogOut } from "lucide-react";
import LibrarianView from "./Librarian";
import MemberView from "./Member";

const Dashboard = ({ user, onLogout }) => {
  return (
    <Box minH="100vh">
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
            Library | {user.role === 'librarian' ? 'Librarian' : 'Member'} dashboard
          </Heading>
        </Flex>

        <Spacer />

        <Box display="flex" alignItems="center" gap={4}>
          <Text display={{ base: "none", md: "block" }}>
            Hello, <b>{user.first_name}</b>
          </Text>
          
          <Button 
            colorPalette="red" 
            variant="ghost" 
            size="sm"
            onClick={onLogout}
            leftIcon={<LogOut size={16} />}
            _hover={{ bg: "red.600", color: "white" }}
          >
            Logout
          </Button>
        </Box>
      </Flex>

      <Box p={{ base: 4, md: 10 }}>
        {user.role === "librarian" ? (
          <LibrarianView />
        ) : (
          <MemberView />
        )}
      </Box>
    </Box>
  );
};

export default Dashboard;
