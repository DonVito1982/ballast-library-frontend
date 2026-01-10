import {useState} from "react";
import {
  Box, Button, Input, Stack, Heading, Text,
  Card, Center
} from "@chakra-ui/react";
import {login} from "../api";

const Login = ({onLoginSuccess}) => {
  const [formData, setFormData] = useState({username: "", password: ""});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (event) => {
    setFormData({...formData, [event.target.name]: event.target.value});
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const data = await login(formData)

      onLoginSuccess(data.user)
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Center h="100vh" p={4}>
      <Card.Root maxW="400px" w="full" p={6} shadow="lg">
        <Card.Header>
          <Heading size="xl" textAlign="center">Library manager</Heading>
          <Text color="gray.500" textAlign="center">Enter your dashboard</Text>
        </Card.Header>

        <Card.Body>
          <form onSubmit={handleSubmit}>
            <Stack gap={4}>
              <Box>
                <Text fontWeight="medium" mb={1}>Username</Text>
                <Input name="username" onChange={handleChange} required />
              </Box>

              <Box>
                <Text fontWeight="medium" mb={1}>Password</Text>
                <Input
                  name="password"
                  onChange={handleChange}
                  type="password"
                  required
                />
              </Box>

              {error && <Text color="red.500" fontSize="sm">{error}</Text>}

              <Button
                type="submit"
                colorScheme="blue"
                width="full"
                loading={loading}
              >
                Login
              </Button>
            </Stack>
          </form>
        </Card.Body>
      </Card.Root>
    </Center>
  );
};

export default Login;
