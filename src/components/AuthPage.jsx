import { useState } from "react";
import { 
  Box, Button, Input, Stack, Text, Card, Center, Tabs
} from "@chakra-ui/react";
import { login, register } from "../api";

const AuthPage = ({ onLoginSuccess }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  
  const [formData, setFormData] = useState({
    username: "",
    password: "",
    first_name: "",
    last_name: "",
    role: "member"
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAuth = async (mode) => {
    setLoading(true);
    setError("");
    try {
      let data;
      if (mode === "login") {
        data = await login({ username: formData.username, password: formData.password });
      } else {
        data = await register(formData);
      }
      onLoginSuccess(data.user);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Center h="100vh" bg="gray.50" p={4}>
      <Card.Root maxW="md" w="full" shadow="2xl">
        <Tabs.Root defaultValue="login">
          <Tabs.List w="full">
            <Tabs.Trigger value="login" flex="1" color="gray.100">Login</Tabs.Trigger>
            <Tabs.Trigger value="register" flex="1" color="gray.100">Register</Tabs.Trigger>
          </Tabs.List>

          <Card.Body>
            {error && <Text color="red.500" mb={4} fontSize="sm" textAlign="center">{error}</Text>}

            <Tabs.Content value="login">
              <Stack gap={4}>
                <Input name="username" placeholder="Username" onChange={handleChange} />
                <Input name="password" type="password" placeholder="Password" onChange={handleChange} />
                <Button colorPalette="blue" onClick={() => handleAuth("login")} loading={loading}>
                  Iniciar Sesión
                </Button>
              </Stack>
            </Tabs.Content>

            <Tabs.Content value="register">
              <Stack gap={3}>
                <Input name="first_name" placeholder="First Name" onChange={handleChange} />
                <Input name="last_name" placeholder="Last Name" onChange={handleChange} />
                <Input name="username" placeholder="Username" onChange={handleChange} />
                <Input name="password" type="password" placeholder="Password" onChange={handleChange} />


                <Box>
                  <Text fontSize="xs" mb={1} fontWeight="medium" color="gray.600">
                    Acount type
                  </Text>
                  <Box
                    as="select"
                    name="role"
                    value={formData.role}
                    onChange={handleChange}
                    w="full"
                    p={2}
                    bg="white"
                    border="1px solid"
                    borderColor="gray.200"
                    borderRadius="md"
                    fontSize="sm"
                    _focus={{
                      borderColor: "blue.500",
                      outline: "none",
                      ring: "1px",
                      ringColor: "blue.500"
                    }}
                    cursor="pointer"
                  >
                    <option value="member">Member (Read)</option>
                    <option value="librarian">Librarian (Staff)</option>
                  </Box>
                </Box>


                <Button colorPalette="green" onClick={() => handleAuth("register")} loading={loading} mt={2}>
                  Create account
                </Button>
              </Stack>
            </Tabs.Content>
          </Card.Body>
        </Tabs.Root>
      </Card.Root>
    </Center>
  );
};

export default AuthPage;
