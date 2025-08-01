import React, { useEffect } from "react";
import { Button, TextField, Box, Stack } from "@mui/material";
import { TreeNode } from "../../types/treenode.type";
import groupsService from "../../services/groups.service";
import { useGeneralContext } from "../../contexts/GeneralContext";
import { get } from "http";

interface EditFondFormProps {
  handleCancel: () => void;
  data: TreeNode | undefined;
  onSuccess: () => void;
}

const EditFondForm: React.FC<EditFondFormProps> = ({
  handleCancel,
  data,
  onSuccess,
}) => {
  const [form, setForm] = React.useState({
    nr: "",
    title: "",
    description: "",
    foldersCount: "",
  });

  useEffect(() => {
    getFolderData(String(data?.id));
  }, [data]);

  const getFolderData = async (id: string) => {
    const response = await groupsService.getGroupById(id);
    setForm({
      nr: response.data.nr,
      title: response.data.title,
      description: response.data.description,
      foldersCount: response.data.foldersCount,
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await groupsService.updateGroup(String(data?.id), form);
      onSuccess();
    } catch (error) {
      console.error("Failed to update group:", error);
    }
  };

  return (
    <Box component="form" onSubmit={onSubmit} sx={{ mt: 2 }}>
      <Stack spacing={3}>
        <TextField
          required
          label="Nr"
          name="nr"
          value={form.nr}
          onChange={handleChange}
          type="number"
        />
        <TextField
          required
          label="Title"
          name="title"
          value={form.title}
          onChange={handleChange}
          multiline
          minRows={2}
        />
        <TextField
          label="Description"
          name="description"
          value={form.description}
          onChange={handleChange}
          multiline
          minRows={2}
        />
        {/* 
        //TODO: check if actually needed or not
        <TextField
          required
          label="Folder Quantity"
          name="foldersCount"
          value={form.foldersCount}
          onChange={handleChange}
          type="number"
        /> */}
        <Box sx={{ color: "text.secondary", fontSize: 14, pl: 0.5 }}>
          {form?.foldersCount} dosje te regjistruara ne kete fond.
        </Box>
        <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 2 }}>
          <Button
            variant="outlined"
            color="inherit"
            onClick={handleCancel}
            size="large"
          >
            Close
          </Button>
          <Button
            variant="contained"
            color="primary"
            type="submit"
            size="large"
          >
            Modifiko
          </Button>
        </Box>
      </Stack>
    </Box>
  );
};

export default EditFondForm;
