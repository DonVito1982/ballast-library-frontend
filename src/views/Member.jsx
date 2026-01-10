import { useEffect, useState } from "react";
import { 
  Box, Heading, Tabs, Badge, Text, Spinner, 
  Table, Stack, Button
} from "@chakra-ui/react";
import { createBorrow, getBooks, getBorrows } from "../api";
import { AlertTriangle } from "lucide-react";
import BooksTable from "../components/BooksTable";

const MemberView = () => {
  const [books, setBooks] = useState([]);
  const [myBorrows, setMyBorrows] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getBooks(), getBorrows()])
      .then(([booksData, borrowsData]) => {
        setBooks(booksData);
        setMyBorrows(borrowsData);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleRequestLoan = async (bookId) => {
    try {
      await createBorrow(bookId);
      const [booksData, borrowsData] = await Promise.all([
        getBooks(),
        getBorrows()
      ]);
      setBooks(booksData);
      setMyBorrows(borrowsData);

      // Aquí podrías mostrar un aviso de éxito en el futuro
    } catch (error) {
      alert(error.message);
    }
  };

  if (loading) return <Spinner size="xl" mt={10} />;

  return (
    <Box>
      <Heading size="lg" mb={6}>Mi Biblioteca</Heading>

      <Tabs.Root defaultValue="catalog" variant="line">
        <Tabs.List>
          <Tabs.Trigger value="catalog" bg="gray.300">Book Catalog</Tabs.Trigger>
          <Tabs.Trigger value="my_loans" bg="gray.800" color="gray.100">
            My loans <Badge ml={2} colorPalette="blue">{myBorrows.filter(b => !b.returned_at).length}</Badge>
          </Tabs.Trigger>
        </Tabs.List>

        <Tabs.Content value="catalog" mt={6}>
          <BooksTable
            books={books} 
            actions={(book) => (
              <Button 
                size="xs" 
                color={book.available_copies > 0 ? "gray.100" : "blue.50"} 
                disabled={book.available_copies === 0}
                variant={book.available_copies > 0 ? "solid" : "outline"}
                onClick={() => handleRequestLoan(book.id)}
              >
                {book.available_copies > 0 ? "Borrow" : "Not available"}
              </Button>
            )}
          />
        </Tabs.Content>

        <Tabs.Content value="my_loans" mt={6}>
          <MyLoansTable loans={myBorrows} />
        </Tabs.Content>
      </Tabs.Root>
    </Box>
  );
};

const MyLoansTable = ({ loans }) => {
  const isOverdue = (dueDate, returnedAt) => {
    if (returnedAt) return false;
    return new Date(dueDate) < new Date();
  };

  return (
    <Box overflowX="auto" bg="white" borderRadius="lg" border="1px solid" borderColor="gray.200">
      <Table.Root size="sm">
        <Table.Header bg="gray.50">
          <Table.Row>
            <Table.ColumnHeader>Libro</Table.ColumnHeader>
            <Table.ColumnHeader>Fecha de Vencimiento</Table.ColumnHeader>
            <Table.ColumnHeader>Estado</Table.ColumnHeader>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {loans.map((loan) => {
            const overdue = isOverdue(loan.due_at, loan.returned_at);
            return (
              <Table.Row 
                key={loan.id} 
                bg={overdue ? "red.50" : "transparent"}
              >
                <Table.Cell fontWeight="medium">{loan.book.title}</Table.Cell>
                <Table.Cell color={overdue ? "red.600" : "inherit"}>
                  <Stack direction="row" align="center" gap={1}>
                    {overdue && <AlertTriangle size={14} />}
                    <Text fontWeight={overdue ? "bold" : "normal"}>
                      {new Date(loan.due_at).toLocaleDateString()}
                    </Text>
                  </Stack>
                </Table.Cell>
                <Table.Cell>
                  {loan.returned_at ? (
                    <Badge colorPalette="green">Devuelto</Badge>
                  ) : overdue ? (
                    <Badge colorPalette="red" variant="solid">Atrasado</Badge>
                  ) : (
                    <Badge colorPalette="blue" variant="outline">En posesión</Badge>
                  )}
                </Table.Cell>
              </Table.Row>
            );
          })}
        </Table.Body>
      </Table.Root>
    </Box>
  );
};

export default MemberView;
