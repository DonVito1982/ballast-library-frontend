import {useEffect, useState} from "react";
import {Box, Heading, Tabs, Table, Badge, Text, Spinner, Checkbox, HStack, Button, IconButton} from "@chakra-ui/react";
import {getBooks, getBorrows, returnBookBorrow, updateBook} from "../api";
import BooksTable from "../components/BooksTable";
import {CheckCircle, Clock, Edit} from "lucide-react";
import EditBookModal from "../components/EditBookModal";

const LibrarianView = () => {
  const [books, setBooks] = useState([]);
  const [borrows, setBorrows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showReturned, setShowReturned] = useState(true);

  const [activeTab, setActiveTab] = useState("books");

  const fetchData = async () => {
    setLoading(true);
    try {
      const [booksData, borrowsData] = await Promise.all([
        getBooks(),
        getBorrows(showReturned)
      ]);
      setBooks(booksData);
      setBorrows(borrowsData);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [showReturned]);

  const handleReturn = async (id) => {
    try {
      await returnBookBorrow(id);
      fetchData(); // Refrescamos los datos
    } catch (error) {
      alert(error.message);
    }
  };

  const dueToday = borrows.filter(borrow => {
    if (borrow.returned_at) return false;
    const today = new Date().toISOString().split('T')[0];
    const dueDate = borrow.due_at.split('T')[0];
    return today === dueDate;
  });

  const [selectedBook, setSelectedBook] = useState();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleEditClick = (book) => {
    setSelectedBook(book);
    setIsModalOpen(true);
  };

  const handleSaveBook = async (id, data) => {
    try {
      await updateBook(id, data);
      setIsModalOpen(false);
      fetchData(); // Refresca la tabla
    } catch (error) {
      alert(error.message);
    }
  };

  const editAction = (book) => (
    <IconButton aria-label="Edit" size="xs" variant="ghost" onClick={() => handleEditClick(book)}>
      <Edit size={14} />
      </IconButton>
  )

  if (loading) return <Spinner size="xl" mt={10} />;

  return (
    <Box>
      <Heading size="lg" mb={6}>Control Panel</Heading>

      <Tabs.Root value={activeTab} variant="enclosed" onValueChange={(details) => setActiveTab(details.value)}>
        <Tabs.List>
          <Tabs.Trigger value="books">Books ({books.length})</Tabs.Trigger>
          <Tabs.Trigger value="borrows">Book Loans</Tabs.Trigger>
          <Tabs.Trigger value="dueToday">
            Due today <Badge ml={2} colorPalette="red">{dueToday.length}</Badge>
          </Tabs.Trigger>
        </Tabs.List>

        <Tabs.Content value="books" mt={4}>
          <BooksTable books={books} actions={editAction} />
        </Tabs.Content>

        <Tabs.Content value="borrows" mt={4}>
          <BorrowsTable
            data={borrows}
            onFilterChange={setShowReturned}
            filterValue={showReturned}
            onReturn={handleReturn}
          />
        </Tabs.Content>

        <Tabs.Content value="dueToday" mt={4}>
          {dueToday.length > 0 ? (
            <BorrowsTable data={dueToday} />
          ) : (
            <Text color="gray.500">There are no pending loans due today.</Text>
          )}
        </Tabs.Content>
      </Tabs.Root>
      hola
      <EditBookModal
        book={selectedBook}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveBook}
      />  
    </Box>
  );
};

const BorrowsTable = ({data, onFilterChange, filterValue, onReturn}) => (
  <Box>
    <HStack mb={4} justify="flex-end">
      <Checkbox.Root
        checked={filterValue}
        onCheckedChange={(e) => onFilterChange(!!e.checked)}
      >
        <Checkbox.HiddenInput />
        <Checkbox.Control />
        <Checkbox.Label fontSize="sm">Show returned books</Checkbox.Label>
      </Checkbox.Root>
    </HStack>
    <Box overflowX="auto" bg="white" borderRadius="lg" border="1px solid" borderColor="gray.200">
      <Table.Root size="sm" variant="line" interactive>
        <Table.Header bg="gray.50">
          <Table.Row>
            <Table.ColumnHeader>Status</Table.ColumnHeader>
            <Table.ColumnHeader>Book Title</Table.ColumnHeader>
            <Table.ColumnHeader>User</Table.ColumnHeader>
            <Table.ColumnHeader>Due date</Table.ColumnHeader>
            <Table.ColumnHeader>Action</Table.ColumnHeader>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {data.map((loan) => {
            const isReturned = !!loan.returned_at;
            return (
              <Table.Row
                key={loan.id}
                opacity={isReturned ? 0.6 : 1}
                bg={isReturned ? "gray.50" : "transparent"}
              >
                <Table.Cell>
                  {isReturned ? (
                    <Badge colorPalette="green" variant="subtle">
                      <CheckCircle size={10} style={{marginRight: '4px'}} /> Returned
                    </Badge>
                  ) : (
                    <Badge colorPalette="orange" variant="solid">
                      <Clock size={10} style={{marginRight: '4px'}} /> Still due
                    </Badge>
                  )}
                </Table.Cell>
                <Table.Cell fontWeight={isReturned ? "normal" : "semibold"}>
                  {loan.book.title}
                </Table.Cell>
                <Table.Cell>{loan.user.first_name} {loan.user.last_name}</Table.Cell>
                <Table.Cell>
                  <Text textDecoration={isReturned ? "line-through" : "none"}>
                    {new Date(loan.due_at).toLocaleDateString()}
                  </Text>
                </Table.Cell>
                <Table.Cell>
                  {!isReturned && (
                    <Button
                      size="xs"
                      colorPalette="green"
                      variant="surface"
                      onClick={() => onReturn(loan.id)}
                      leftIcon={<CheckCircle size={14} />}
                    >
                      Return
                    </Button>
                  )}
                </Table.Cell>
              </Table.Row>
            );
          })}
        </Table.Body>
      </Table.Root>
    </Box>
  </Box>
);

export default LibrarianView;
