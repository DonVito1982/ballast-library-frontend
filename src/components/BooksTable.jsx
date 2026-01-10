import {Badge, Box, HStack, IconButton, Table} from "@chakra-ui/react";
import {Edit, Trash2} from "lucide-react";

const BooksTable = ({ data }) => (
  <Box overflowX="auto">
    <Table.Root size="sm" variant="striped" colorPalette="blue" interactive>
      <Table.Header bg="blue.600">
        <Table.Row>
          <Table.ColumnHeader>Title</Table.ColumnHeader>
          <Table.ColumnHeader>Author</Table.ColumnHeader>
          <Table.ColumnHeader>Genre</Table.ColumnHeader>
          <Table.ColumnHeader>ISBN</Table.ColumnHeader>
          <Table.ColumnHeader textAlign="right">Total copies</Table.ColumnHeader>
          <Table.ColumnHeader textAlign="right">Actions</Table.ColumnHeader>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        {data.map((book) => (
          <Table.Row key={book.id} _hover={{ bg: "blue.50" }}>
            <Table.Cell fontWeight="bold" color="gray.800">{book.title}</Table.Cell>
            <Table.Cell color="gray.700">{book.author}</Table.Cell>
            <Table.Cell color="gray.700">{book.genre}</Table.Cell>
            <Table.Cell>
              <Badge variant="subtle" colorPalette="gray">{book.isbn}</Badge>
            </Table.Cell>
            <Table.Cell textAlign="right" color="gray.700">{book.available_copies}</Table.Cell>
            <Table.Cell textAlign="center">
              <HStack gap={2} justify="center">
                <IconButton aria-label="Edit" size="xs" variant="ghost">
                  <Edit size={14} />
                </IconButton>
                <IconButton aria-label="Edit" size="xs" variant="ghost" colorPalette="red">
                  <Trash2 size={14} />
                </IconButton>
              </HStack>
            </Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table.Root>
  </Box>
);

export default BooksTable;
