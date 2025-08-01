import React from "react";
import { Box, Button, TextField, Typography } from "@mui/material";
import { useGeneralContext } from "../../contexts/GeneralContext";

interface StructureFormProps {
  handleCloseFormModal: () => void;
  onSubmit: (values: any) => void;
}

const StructureForm: React.FC<StructureFormProps> = ({
  handleCloseFormModal,
  onSubmit,
}) => {
  const {
    newCreatedFolderName,
    setNewCreatedFolderName,
    nrOfLevelCreation,
    selectedFolder,
  } = useGeneralContext();

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setNewCreatedFolderName(e.target.value);
  };

  const onSubmitHandler = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = {
      title: newCreatedFolderName,
      nr: nrOfLevelCreation,
      folderDetails: {},
      folderType: "administrative",
      description: (
        event.currentTarget.elements.namedItem(
          "description"
        ) as HTMLInputElement
      )?.value,
      fileQuantity: (
        event.currentTarget.elements.namedItem("quantity") as HTMLInputElement
      )?.value,
      isPublic: 0,
      classificationLevel: "Teper sekret",
      __KEY__: Date.now(),
      isDirectory: true,
      type: "structure",
      parentId: selectedFolder?.data.id,
    };

    onSubmit(formData);
    handleCloseFormModal();
  };

  return (
    <Box
      component="form"
      onSubmit={onSubmitHandler}
      sx={{ p: 3, maxWidth: 500 }}
    >
      <Typography variant="h5" align="center" gutterBottom>
        Create Strukture
      </Typography>

      <TextField
        fullWidth
        label="Title:"
        name="title"
        required
        value={newCreatedFolderName}
        onChange={handleTitleChange}
        margin="normal"
      />

      <TextField
        fullWidth
        label="Description:"
        name="description"
        multiline
        rows={4}
        margin="normal"
      />

      <TextField
        fullWidth
        label="Folder Quantity:"
        name="quantity"
        type="number"
        margin="normal"
        inputProps={{ min: 1 }}
        onInput={(e: React.ChangeEvent<HTMLInputElement>) => {
          if (e.target.value === "" || Number(e.target.value) < 1) {
            e.target.value = "1";
          }
        }}
      />

      <Box sx={{ display: "flex", justifyContent: "center", gap: 2, mt: 3 }}>
        <Button variant="outlined" onClick={handleCloseFormModal}>
          Close
        </Button>
        <Button variant="contained" color="primary" type="submit">
          Save
        </Button>
      </Box>
    </Box>
  );
};

export default StructureForm;
