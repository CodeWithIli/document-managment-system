import React from "react";
import { Box, Button, TextField, Typography } from "@mui/material";
import { useGeneralContext } from "../../contexts/GeneralContext";

interface FundFormProps {
  handleCloseFormModal: () => void;
  onSubmit: (formData: any) => void;
}

const FundForm: React.FC<FundFormProps> = ({
  handleCloseFormModal,
  onSubmit,
}) => {
  const {
    newCreatedFolderName,
    setNewCreatedFolderName,
    nrOfLevelCreation,
    setNrOfLevelCreation,
  } = useGeneralContext();

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setNewCreatedFolderName(e.target.value);
  };

  const handleNrChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Math.max(1, Number(e.target.value));
    setNrOfLevelCreation(value);
  };

  const onSubmitHandler = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = {
      title: newCreatedFolderName,
      nr: nrOfLevelCreation,
      description: (
        event.currentTarget.elements.namedItem(
          "description"
        ) as HTMLInputElement
      )?.value,
      foldersAmount: (
        event.currentTarget.elements.namedItem("quantity") as HTMLInputElement
      )?.value,
      folderDetails: {},
      folderType: "administrative",
      isPublic: 0,
      classificationLevel: "Teper sekret",
      __KEY__: Date.now(),
      isDirectory: true,
      type: "fond",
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
        Create Fond
      </Typography>

      <TextField
        fullWidth
        label="Nr:"
        name="number"
        required
        type="number"
        inputProps={{ min: 1 }}
        value={nrOfLevelCreation}
        onChange={handleNrChange}
        margin="normal"
      />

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
        defaultValue={1}
        required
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

export default FundForm;
