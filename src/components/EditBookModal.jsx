import {useState, useEffect} from "react";
import {
  Box, DialogRoot, DialogContent, DialogHeader, DialogBody, DialogFooter,
  DialogActionTrigger, DialogTitle, Button, Input, Stack, Text,
  Portal,
  DialogBackdrop,
  DialogPositioner
} from "@chakra-ui/react";

const EditBookModal = ({book, isOpen, onClose, onSave}) => {
  const [formData, setFormData] = useState({title: "", author: "", genre: "", total_copies: 0});

  useEffect(() => {
    if (book) {
      setFormData({
        title: book.title,
        author: book.author,
        genre: book.genre,
        total_copies: book.total_copies
      });
    }
  }, [book]);

  const handleChange = (e) => {
    const {name, value} = e.target;
    setFormData(prev => ({...prev, [name]: value}));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(book.id, formData);
  };

  return (
    <DialogRoot open={isOpen} onOpenChange={onClose}>
      <Portal>
        <DialogBackdrop>
          <DialogPositioner>
            <DialogContent>
              <form onSubmit={handleSubmit}>
                <DialogHeader>
                  <DialogTitle>Editar Libro</DialogTitle>
                </DialogHeader>

                <DialogBody>
                  <Stack gap={4}>
                    <Box>
                      <Text fontWeight="medium" mb={1}>Title</Text>
                      <Input color="gray.500" name="title" value={formData.title} onChange={handleChange} required />
                    </Box>
                    <Box>
                      <Text color="blue.500" fontWeight="medium" mb={1}>Author</Text>
                      <Input color="gray.500" name="author" value={formData.author} onChange={handleChange} required />
                    </Box>
                    <Box>
                      <Text color="blue.500" fontWeight="medium" mb={1}>Genre</Text>
                      <Input color="gray.500" name="genre" value={formData.genre} onChange={handleChange} required />
                    </Box>
                    <Box>
                      <Text color="blue.500" fontWeight="medium" mb={1}>Total copies</Text>
                      <Input color="gray.500" name="total_copies" type="number" value={formData.total_copies} onChange={handleChange} required />
                    </Box>
                  </Stack>
                </DialogBody>

                <DialogFooter>
                  <DialogActionTrigger asChild>
                    <Button variant="outline" onClick={onClose}>Cancelar</Button>
                  </DialogActionTrigger>
                  <Button type="submit" colorPalette="blue">Guardar Cambios</Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </DialogPositioner>
        </DialogBackdrop>
      </Portal>
    </DialogRoot>
  );
};

export default EditBookModal;
