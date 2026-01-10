import {Box, Table} from "@chakra-ui/react";

const BooksTable = ({ data }) => (
  <Box overflowX="auto">
    <Table.Root size="sm" variant="line">
      <Table.Header>
        <Table.Row>
          <Table.ColumnHeader>Title</Table.ColumnHeader>
          <Table.ColumnHeader>Author</Table.ColumnHeader>
          <Table.ColumnHeader>Genre</Table.ColumnHeader>
          <Table.ColumnHeader>ISBN</Table.ColumnHeader>
          <Table.ColumnHeader textAlign="right">Total copiesitas</Table.ColumnHeader>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        {data.map((book) => (
          <Table.Row key={book.id}>
            <Table.Cell fontWeight="bold">{book.title}</Table.Cell>
            <Table.Cell>{book.author}</Table.Cell>
            <Table.Cell>{book.genre}</Table.Cell>
            <Table.Cell><Text fontSize="xs" fontFamily="mono">{book.isbn}</Text></Table.Cell>
            <Table.Cell textAlign="right">{book.total_copies}</Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table.Root>
  </Box>
);

export default BooksTable;
