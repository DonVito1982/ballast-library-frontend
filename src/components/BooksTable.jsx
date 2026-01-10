import {useState} from "react";
import {
  Box, Input, Table, HStack, Text, Badge, Stack
} from "@chakra-ui/react";
import {Search} from "lucide-react";

const BooksTable = ({books, actions}) => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredBooks = books.filter(book =>
    book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    book.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
    book.isbn.includes(searchTerm) || book.genre.includes(searchTerm.toLowerCase())
  );

  return (
    <Stack gap={4} w="full">
      <Box position="relative">
        <Input
          placeholder="Search by title, author or ISBN"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          bg="white"
          pl="40px"
        />
        <Box position="absolute" left="12px" top="50%" transform="translateY(-50%)" color="gray.400">
          <Search size={18} />
        </Box>
      </Box>

      <Box overflowX="auto" bg="white" borderRadius="lg" border="1px solid" borderColor="gray.200 shadow='sm'">
        <Table.Root size="sm" variant="striped" interactive>
          <Table.Header bg="gray.50">
            <Table.Row>
              <Table.ColumnHeader>Title / Author</Table.ColumnHeader>
              <Table.ColumnHeader>Genre</Table.ColumnHeader>
              <Table.ColumnHeader>ISBN</Table.ColumnHeader>
              <Table.ColumnHeader textAlign="right">Copies</Table.ColumnHeader>
              {actions && <Table.ColumnHeader textAlign="center">Actions</Table.ColumnHeader>}
            </Table.Row>
          </Table.Header>
          <Table.Body>
            {filteredBooks.length > 0 ? (
              filteredBooks.map((book) => (
                <Table.Row key={book.id} opacity={book.available_copies == 0 ? 0.5 : 1}>
                  <Table.Cell>
                    <Text fontWeight="bold">{book.title}</Text>
                    <Text fontSize="xs" color="gray.500">{book.author}</Text>
                  </Table.Cell>
                  <Table.Cell>
                    <Badge variant="subtle">{book.genre}</Badge>
                  </Table.Cell>
                  <Table.Cell textAlign="right">{book.isbn}</Table.Cell>
                  <Table.Cell textAlign="right">{book.available_copies}</Table.Cell>
                  {actions && (
                    <Table.Cell textAlign="center">
                      <HStack gap={2} justify="center">
                        {actions(book)}
                      </HStack>
                    </Table.Cell>
                  )}
                </Table.Row>
              ))
            ) : (
              <Table.Row>
                <Table.Cell colSpan={4} textAlign="center" py={10} color="gray.500">
                  No books were found
                </Table.Cell>
              </Table.Row>
            )}
          </Table.Body>
        </Table.Root>
      </Box>
    </Stack>
  );
};

export default BooksTable;
