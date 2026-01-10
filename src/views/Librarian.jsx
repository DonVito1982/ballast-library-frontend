import { useEffect, useState } from "react";
import { 
  Box, Heading, Tabs, Table, Badge, Text, Spinner, Stack 
} from "@chakra-ui/react";
import { getBooks, getBorrows } from "../api";

const LibrarianView = () => {
  const [books, setBooks] = useState([]);
  const [borrows, setBorrows] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getBooks(), getBorrows()])
      .then(([booksData, borrowsData]) => {
        setBooks(booksData);
        setBorrows(borrowsData);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);


  const dueToday = borrows.filter(borrow => {
    if (borrow.returned_at) return false;
    const today = new Date().toISOString().split('T')[0];
    const dueDate = borrow.due_at.split('T')[0];
    return today === dueDate;
  });

  if (loading) return <Spinner size="xl" mt={10} />;

  return (
    <Box>
      <Heading size="lg" mb={6}>Panel de Control - Bibliotecario</Heading>
      
      <Tabs.Root defaultValue="books" variant="enclosed">
        <Tabs.List>
          <Tabs.Trigger value="books">Inventario ({books.length})</Tabs.Trigger>
          <Tabs.Trigger value="borrows">Préstamos Activos</Tabs.Trigger>
          <Tabs.Trigger value="dueToday">
            Vencen Hoy <Badge ml={2} colorPalette="red">{dueToday.length}</Badge>
          </Tabs.Trigger>
        </Tabs.List>

        <Tabs.Content value="books" mt={4}>
          <BooksTable data={books} />
        </Tabs.Content>

        <Tabs.Content value="borrows" mt={4}>
          <BorrowsTable data={borrows.filter(b => !b.returned_at)} />
        </Tabs.Content>

        <Tabs.Content value="dueToday" mt={4}>
          {dueToday.length > 0 ? (
            <BorrowsTable data={dueToday} />
          ) : (
            <Text color="gray.500">No hay devoluciones pendientes para hoy.</Text>
          )}
        </Tabs.Content>
      </Tabs.Root>
    </Box>
  );
};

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
            <Table.Cell textAlign="right" color="gray.700">{book.total_copies}</Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table.Root>
  </Box>
);

// Componente Interno: Tabla de Préstamos
const BorrowsTable = ({ data }) => (
  <Box overflowX="auto">
    <Table.Root size="sm" variant="line">
      <Table.Header>
        <Table.Row>
          <Table.ColumnHeader>Libro</Table.ColumnHeader>
          <Table.ColumnHeader>Usuario</Table.ColumnHeader>
          <Table.ColumnHeader>Fecha Entrega</Table.ColumnHeader>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        {data.map((loan) => (
          <Table.Row key={loan.id}>
            <Table.Cell>{loan.book.title}</Table.Cell>
            <Table.Cell>{loan.user.first_name} {loan.user.last_name}</Table.Cell>
            <Table.Cell>
              {new Date(loan.due_at).toLocaleDateString()}
            </Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table.Root>
  </Box>
);

export default LibrarianView;
