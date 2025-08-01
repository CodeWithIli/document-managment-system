import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  Divider,
  Grid,
  MenuItem,
  Stack,
  Tab,
  Tabs,
  TextField,
  Typography,
  FormControl,
  RadioGroup,
  FormControlLabel,
  Radio,
} from "@mui/material";
import groupsService from "../../services/groups.service";

interface EditFileFormProps {
  handleCancel: () => void;
  data: any;
  onSuccess: () => void;
}

const folderTypes = [
  { value: "hetimoreGjyqësore", label: "Hetimore-Gjyqësore" },
  { value: "agjenturale", label: "Agjenturiale" },
  { value: "personale", label: "Personale" },
  { value: "drejtimi", label: "Drejtimi" },
  { value: "o.r.v", label: "O.R.V" },
  { value: "objekti", label: "Objekti" },
  { value: "formulare", label: "Formulare" },
  { value: "pune", label: "Pune" },
  { value: "problemitCentralizuar", label: "Problemit Centralizuar" },
];

const EditFileForm: React.FC<EditFileFormProps> = ({
  handleCancel,
  data,
  onSuccess,
}) => {
  const [form, setForm] = useState({
    folderType: data?.folderType || "",
    nr: data?.nr || "",
    title: data?.title || "",
    name: data?.name || "",
    fathersName: data?.fathersName || "",
    surname: data?.surname || "",
    nickname: data?.nickname || "",
    description: data?.description || "",
    location: data?.location?.title || "",
    box: data?.box || "",
    beginningDate: data?.beginningDate || "",
    endDate: data?.endDate || "",
    isPublic: data?.isPublic || false,
    declassificationDate: data?.declassificationDate || "",
    clasificationLevel: data?.clasificationLevel || "",
    pagesAmount: data?.pagesAmount || "",
    deklasifikuar:
      typeof data?.deklasifikuar !== "undefined"
        ? Number(data.deklasifikuar)
        : 0,
  });

  const [tab, setTab] = useState(0);
  const [locations, setLocations] = useState<{ id: string; title: string }[]>(
    []
  );

  useEffect(() => {
    const fetchLocations = async () => {
      const res = await groupsService.findAllTreeSelect();
      setLocations(res?.data?.data || []);
    };
    fetchLocations();
  }, []);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSelectChange = (
    e: React.ChangeEvent<{ name?: string; value: unknown }>
  ) => {
    const name = e.target.name as string;
    setForm((prev) => ({
      ...prev,
      [name]: e.target.value,
    }));
  };

  const handleTabChange = (_: React.SyntheticEvent, newValue: number) => {
    setTab(newValue);
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await groupsService.updateGroup(String(data?.id), form);
      onSuccess();
    } catch (error) {
      console.error("Failed to update file:", error);
    }
  };

  const setDeklasifikuar = (value: number) => {
    setForm((prev) => ({
      ...prev,
      deklasifikuar: value,
    }));
  };

  const leftFields = (
    <Stack spacing={2}>
      <TextField
        select
        required
        label="Tipi i Dosjes"
        name="folderType"
        value={form.folderType}
        onChange={handleSelectChange}
        fullWidth
      >
        {folderTypes.map((option) => (
          <MenuItem key={option.value} value={option.value}>
            {option.label}
          </MenuItem>
        ))}
      </TextField>
      <TextField
        required
        label="Nr."
        name="nr"
        value={form.nr}
        onChange={handleInputChange}
        type="number"
        fullWidth
      />
      <TextField
        required
        label="Title"
        name="title"
        value={form.title}
        onChange={handleInputChange}
        multiline
        minRows={2}
        fullWidth
      />
      <TextField
        label="Përshkrimi"
        name="description"
        value={form.description}
        onChange={handleInputChange}
        multiline
        minRows={2}
        fullWidth
      />
      <TextField
        required
        label="Kutia"
        name="box"
        value={form.box}
        onChange={handleInputChange}
        fullWidth
      />
    </Stack>
  );

  const rightFields = (
    <Stack spacing={2}>
      <Divider sx={{ my: 1 }}>Datat Ekstreme</Divider>
      <TextField
        label="Data e fillimit"
        name="beginningDate"
        value={form.beginningDate}
        onChange={handleInputChange}
        type="date"
        fullWidth
        InputLabelProps={{ shrink: true }}
      />
      <TextField
        label="Data e mbarimit"
        name="endDate"
        value={form.endDate}
        onChange={handleInputChange}
        type="date"
        fullWidth
        InputLabelProps={{ shrink: true }}
      />
      <FormControl component="fieldset" sx={{ mb: 2 }}>
        <Typography variant="subtitle1">Deklasifikuar</Typography>
        <RadioGroup
          row
          value={form.deklasifikuar}
          onChange={(e) => setDeklasifikuar(Number(e.target.value))}
        >
          <FormControlLabel value={1} control={<Radio />} label="Po" />
          <FormControlLabel value={0} control={<Radio />} label="Jo" />
        </RadioGroup>
      </FormControl>
      <TextField
        required
        label="Sasia e fletëve"
        name="pagesAmount"
        value={form.pagesAmount}
        onChange={(e) => {
          const value = Math.max(1, Number(e.target.value));
          setForm((prev) => ({
            ...prev,
            pagesAmount: value,
          }));
        }}
        type="number"
        fullWidth
        inputProps={{ min: 1 }}
      />
      <Typography
        sx={{
          color: "gray",
          pl: 1,
          pb: 1,
          pt: 1,
          fontSize: 14,
        }}
      >
        Sasia aktuale e dosjeve të regjistruara: {data?.foldersCount}
      </Typography>
    </Stack>
  );

  return (
    <Box component="form" onSubmit={onSubmit} sx={{ mt: 2 }}>
      <Tabs value={tab} onChange={handleTabChange} sx={{ mb: 2 }}>
        <Tab label="Info" />
      </Tabs>
      {tab === 0 && (
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            {leftFields}
          </Grid>
          <Grid item xs={12} md={6}>
            {rightFields}
          </Grid>
        </Grid>
      )}
      <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 2, mt: 3 }}>
        <Button
          variant="outlined"
          color="inherit"
          onClick={handleCancel}
          size="large"
        >
          Close
        </Button>
        <Button variant="contained" color="primary" type="submit" size="large">
          Modifiko
        </Button>
      </Box>
    </Box>
  );
};

export default EditFileForm;
