import React, { JSX, useState } from "react";
import {
  Box,
  Tabs,
  Tab,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  RadioGroup,
  FormControlLabel,
  Radio,
  Button,
  Divider,
  Typography,
} from "@mui/material";
import { TreeNode } from "../../types/treenode.type";
import { useGeneralContext } from "../../contexts/GeneralContext";
import AgjenturaleDocumentsList from "./DosjeAgjenturale/AgjenturaleDocumentsList";
import AgjenturalePersonsImplicatedList from "./DosjeAgjenturale/AgjenturalePersonsImplicatedList";
import PersonaleDocumentsList from "./DosjePersonale/PersonaleDocumentsList";
import PersonaleWorkersList from "./DosjePersonale/PersonaleWorkersList";
import PersonalePersonsList from "./DosjePersonale/PersonalePersonsList";
import DrejtimiDocumentsList from "./DosjeDrejtimi/DrejtimiDocumentsList";
import DrejtimiWorkersList from "./DosjeDrejtimi/DrejtimiWorkersList";
import DrejtimiNicknamesList from "./DosjeDrejtimi/DrejtimiNicknamesList";
import OrvDocumentsList from "./DosjeORV/OrvDocumentsList";
import OrvMaterialsInventoryList from "./DosjeORV/OrvMaterialsInventoryList ";
import EventsList from "./DosjeORV/EventsList";
import ObjektiMaterialsInventory from "./DosjeObjekti/ObjetkiMaterialsInventory";
import ObjektiPersonsList from "./DosjeObjekti/ObjektiPersonsList";
import ObjektiWorkersList from "./DosjeObjekti/ObjektiWorkersList";
import ObjektiPersonsActionList from "./DosjeObjekti/ObjektiPersonsActionList";
import FormulareDocumentsList from "./DosjeFormulare/FormulareDocumentsList";
import FormulareWorkersList from "./DosjeFormulare/FormulareWorkersList";
import FormulareNicknamesList from "./DosjeFormulare/FormulareNicknamesList";
import FormulareRelationsList from "./DosjeFormulare/FormulareRelationsList";
import PunePersonsImplicatedList from "./DosjePune/PunePersonsImplicatedList";
import PuneDocumentsList from "./DosjePune/PuneDocumentsList";
import ProblemitDocumentsList from "./DosjeProblemitCentralizuar/ProblemitDocumentsList";
import ProblemitPersonsImplicatedList from "./DosjeProblemitCentralizuar/ProblemitPersonsImplicatedList";
import DocumentsList from "./DosjeHetimore/DocumentsList";
import MaterialsInventory from "./DosjeHetimore/MaterialsInventory";
import AgjenturaleWorkersList from "./DosjeAgjenturale/WorkersList";

interface FileFormProps {
  handleCancel: () => void;
  onClassificationChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  handleCloseFormModal: () => void;
  onSubmit: (formData: any) => void;
}

const FileForm: React.FC<FileFormProps> = ({
  handleCancel,
  onClassificationChange,
  handleCloseFormModal,
  onSubmit,
}) => {
  const [tabIndex, setTabIndex] = useState(0);
  const [fileType, setFileType] = useState("administrative");
  const [deklasifikuar, setDeklasifikuar] = useState(0);
  const [classificationLevel, setClassificationLevel] =
    useState("Teper sekret");
  const [box, setBox] = useState<number | undefined>(undefined);
  const [description, setDescription] = useState("");
  const [pagesAmount, setPagesAmount] = useState<number | undefined>(undefined);
  const [beginningDate, setBeginningDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [declassificationDate, setDeclassificationDate] = useState<
    undefined | string
  >(undefined);
  const [declassficationDecissionNumber, setDeclassficationDecissionNumber] =
    useState<number | undefined>(undefined);
  const [addRow, setAddRow] = useState<any>({});
  const [subTab, setSubTab] = useState(0);

  const {
    newCreatedFolderName,
    setNewCreatedFolderName,
    nrOfLevelCreation,
    setNrOfLevelCreation,
    selectedFolder,
  } = useGeneralContext();

  const fileTypes = [
    { value: "administrative", text: "Administrative" },
    { value: "hetimoreGjyqësore", text: "Hetimore-Gjyqësore" },
    { value: "agjenturale", text: "Agjenturale" },
    { value: "personale", text: "Personale" },
    { value: "drejtimi", text: "Drejtimi" },
    { value: "o.r.v", text: "O.R.V" },
    { value: "objekti", text: "Objekti" },
    { value: "formulare", text: "Formulare/Përpunimi" },
    { value: "problemitCentralizuar", text: "Problemit të centralizuar" },
    { value: "pune", text: "Pune" },
    { value: "teTjera", text: "Të tjera" },
  ];

  const onSubmitHandler = (e: React.FormEvent) => {
    e.preventDefault();

    const formData = {
      beginningDate,
      endDate,
      classificationLevel,
      box,
      description,
      folderDetails: {},
      folderType: fileType,
      isDirectory: true,
      isPublic: 0,
      nr: nrOfLevelCreation,
      pagesAmount: pagesAmount,
      parentId: selectedFolder?.data?.id,
      title: newCreatedFolderName,
      type: "folder",
      __KEY__: Date.now(),
      ...(declassificationDate && { declassificationDate }),
      declassficationDecissionNumber,
    };

    onClassificationChange({ target: { value: deklasifikuar } } as any);

    onSubmit(formData);
    handleCloseFormModal();
  };

  const postData = (data: any, type: any) => {
    setAddRow((row: any) => ({
      ...row,
      [type]: data,
    }));
  };

  interface TabDefinition {
    label: string;
    component: JSX.Element;
  }

  const getFileTypeTabs = (): TabDefinition[] => {
    const makePostData = (key: string) => (data: unknown) =>
      postData(data, key);

    switch (fileType) {
      case "hetimoreGjyqësore":
        return [
          {
            label: "Dokumente",
            component: <DocumentsList postData={makePostData("documents")} />,
          },
          {
            label: "Materiale",
            component: (
              <MaterialsInventory postData={makePostData("materials")} />
            ),
          },
        ];
      case "agjenturale":
        return [
          {
            label: "Dokumente",
            component: (
              <AgjenturaleDocumentsList postData={makePostData("documents")} />
            ),
          },
          {
            label: "Punëtorë",
            component: (
              <AgjenturaleWorkersList postData={makePostData("materials")} />
            ),
          },
          {
            label: "Persona të implikuar",
            component: (
              <AgjenturalePersonsImplicatedList
                postData={makePostData("implicatedPersons")}
              />
            ),
          },
        ];
      case "personale":
        return [
          {
            label: "Dokumente",
            component: (
              <PersonaleDocumentsList postData={makePostData("documents")} />
            ),
          },
          {
            label: "Punëtorë",
            component: (
              <PersonaleWorkersList postData={makePostData("workersList")} />
            ),
          },
          {
            label: "Persona të njohur",
            component: (
              <PersonalePersonsList postData={makePostData("personsList")} />
            ),
          },
        ];
      case "drejtimi":
        return [
          {
            label: "Dokumente",
            component: (
              <DrejtimiDocumentsList postData={makePostData("documents")} />
            ),
          },
          {
            label: "Punëtorë",
            component: (
              <DrejtimiWorkersList postData={makePostData("workersList")} />
            ),
          },
          {
            label: "Pseudonime",
            component: (
              <DrejtimiNicknamesList postData={makePostData("nicknamesList")} />
            ),
          },
        ];
      case "o.r.v":
        return [
          {
            label: "Dokumente",
            component: (
              <OrvDocumentsList postData={makePostData("documents")} />
            ),
          },
          {
            label: "Materiale",
            component: (
              <OrvMaterialsInventoryList postData={makePostData("materials")} />
            ),
          },
          {
            label: "Ngjarje",
            component: <EventsList postData={makePostData("events")} />,
          },
        ];
      case "objekti":
        return [
          {
            label: "Materiale",
            component: (
              <ObjektiMaterialsInventory postData={makePostData("materials")} />
            ),
          },
          {
            label: "Persona të njohur",
            component: (
              <ObjektiPersonsList postData={makePostData("personsList")} />
            ),
          },
          {
            label: "Punëtorë",
            component: (
              <ObjektiWorkersList postData={makePostData("workersList")} />
            ),
          },
          {
            label: "Persona të implikuar",
            component: (
              <ObjektiPersonsActionList
                postData={makePostData("personsActionList")}
              />
            ),
          },
        ];
      case "formulare":
        return [
          {
            label: "Dokumente",
            component: (
              <FormulareDocumentsList postData={makePostData("documents")} />
            ),
          },
          {
            label: "Punëtorë",
            component: (
              <FormulareWorkersList postData={makePostData("workersList")} />
            ),
          },
          {
            label: "Pseudonime",
            component: (
              <FormulareNicknamesList
                postData={makePostData("nicknamesList")}
              />
            ),
          },
          {
            label: "Relacione",
            component: (
              <FormulareRelationsList
                postData={makePostData("relacionsList")}
              />
            ),
          },
        ];
      case "pune":
        return [
          {
            label: "Dokumente",
            component: (
              <PuneDocumentsList postData={makePostData("documents")} />
            ),
          },
          {
            label: "Persona të implikuar",
            component: (
              <PunePersonsImplicatedList
                postData={makePostData("implicatedPersons")}
              />
            ),
          },
        ];
      case "problemitCentralizuar":
        return [
          {
            label: "Dokumente",
            component: (
              <ProblemitDocumentsList postData={makePostData("documents")} />
            ),
          },
          {
            label: "Persona të implikuar",
            component: (
              <ProblemitPersonsImplicatedList
                postData={makePostData("implicatedPersons")}
              />
            ),
          },
        ];
      default:
        return [];
    }
  };

  return (
    <Box
      component="form"
      onSubmit={onSubmitHandler}
      sx={{ p: 2, maxWidth: "100%", overflowY: "auto", maxHeight: "80vh" }}
    >
      <Tabs
        value={tabIndex}
        onChange={(_, val) => setTabIndex(val)}
        sx={{
          borderBottom: 1,
          borderColor: "divider",
          mb: 2,
          position: "sticky",
          top: 0,
          bgcolor: "background.paper",
          zIndex: 1,
        }}
        variant="scrollable"
        scrollButtons="auto"
      >
        <Tab label="Info" />
        {getFileTypeTabs().map((tab, index) => (
          <Tab key={tab.label} label={tab.label} />
        ))}
      </Tabs>

      {tabIndex === 0 && (
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            gap: 4,
          }}
        >
          <Box sx={{ flex: 1 }}>
            <FormControl fullWidth sx={{ mb: 2 }}>
              <InputLabel>Tipi i Dosjes</InputLabel>
              <Select
                label="Tipi i Dosjes"
                value={fileType}
                onChange={(e) => {
                  setFileType(e.target.value);
                  setTabIndex(0);
                }}
              >
                {fileTypes.map((type) => (
                  <MenuItem key={type.value} value={type.value}>
                    {type.text}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <TextField
              fullWidth
              required
              label="Nr."
              type="number"
              value={nrOfLevelCreation}
              onChange={(e) => {
                const value = Math.max(1, Number(e.target.value));
                setNrOfLevelCreation(() => value);
              }}
              sx={{ mb: 2 }}
            />

            <TextField
              fullWidth
              required
              label="Title"
              value={newCreatedFolderName}
              onChange={(e) => setNewCreatedFolderName(e.target.value)}
              sx={{ mb: 2 }}
            />

            <TextField
              fullWidth
              label="Përshkrimi"
              multiline
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              sx={{ mb: 2 }}
            />

            <TextField
              fullWidth
              required
              label="Kutia"
              type="number"
              value={box}
              inputProps={{ min: 1 }}
              onChange={(e) => {
                const value = Math.max(1, Number(e.target.value));
                setBox(() => value);
              }}
              sx={{ mb: 2 }
            }
            />
          </Box>

          <Box sx={{ flex: 1 }}>
            <Typography variant="subtitle1" sx={{ mb: 1 }}>
              Datat Ekstreme
            </Typography>

            <TextField
              fullWidth
              required
              label="Data e fillimit"
              type="date"
              value={beginningDate}
              onChange={(e) => setBeginningDate(e.target.value)}
              InputLabelProps={{ shrink: true }}
              sx={{ mb: 2 }}
            />

            <TextField
              fullWidth
              required
              label="Data e mbarimit"
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              InputLabelProps={{ shrink: true }}
              sx={{ mb: 2 }}
            />

            <FormControl component="fieldset" sx={{ mb: 2 }}>
              <Typography variant="subtitle1">Deklasifikuar</Typography>
              <RadioGroup
                row
                value={deklasifikuar}
                onChange={(e) => setDeklasifikuar(Number(e.target.value))}
              >
                <FormControlLabel value={1} control={<Radio />} label="Po" />
                <FormControlLabel value={0} control={<Radio />} label="Jo" />
              </RadioGroup>
            </FormControl>

            {deklasifikuar ? (
              <>
                <TextField
                  fullWidth
                  required
                  label="Data e vendimit"
                  type="date"
                  value={declassificationDate}
                  onChange={(e) => setDeclassificationDate(e.target.value)}
                  InputLabelProps={{ shrink: true }}
                  sx={{ mb: 2 }}
                />
                <TextField
                  fullWidth
                  label="Numri i Vendimit"
                  type="number"
                  value={declassficationDecissionNumber}
                  onChange={(e) => {
                    const value = Math.max(1, Number(e.target.value));
                    setDeclassficationDecissionNumber(() => value);
                  }}
                  sx={{ mb: 2 }}
                  inputProps={{ min: 1 }}
                />
              </>
            ) : (
              <FormControl fullWidth sx={{ mb: 2 }}>
                <InputLabel>Folderi i klasifikimit</InputLabel>
                <Select
                label="Folderi i klasifikimit"
                  value={classificationLevel}
                  onChange={(e) => setClassificationLevel(e.target.value)}
                >
                  <MenuItem value="Teper sekret">Teper Sekret</MenuItem>
                  <MenuItem value="sekret">Sekret</MenuItem>
                  <MenuItem value="konfidencial">Konfidencial</MenuItem>
                  <MenuItem value="kufizuar">I kufizuar</MenuItem>
                  <MenuItem value="Pa Folder">Pa Folder</MenuItem>
                </Select>
              </FormControl>
            )}

            <TextField
              fullWidth
              label="Sasia e fletëve"
              type="number"
              value={pagesAmount}
              onChange={(e) => {
                const value = Math.max(1, Number(e.target.value));
                setPagesAmount(() => value);
              }}
              sx={{ mb: 2 }}
              inputProps={{ min: 1 }}
            />
          </Box>
        </Box>
      )}

      {tabIndex > 0 && (
        <Box sx={{ width: "100%" }}>
          {getFileTypeTabs()[tabIndex - 1]?.component ?? null}
        </Box>
      )}

      <Divider sx={{ my: 2 }} />

      <Box
        sx={{
          display: "flex",
          justifyContent: "flex-end",
          gap: 2,
          position: "sticky",
          bottom: 0,
          bgcolor: "background.paper",
          py: 2,
        }}
      >
        <Button variant="outlined" onClick={handleCancel}>
          Anulo
        </Button>
        <Button variant="contained" type="submit">
          Save
        </Button>
      </Box>
    </Box>
  );
};

export default FileForm;
