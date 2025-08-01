import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Box from "@mui/material/Box";
import LogTable from "./LogTable";
import { useGeneralContext } from "../contexts/GeneralContext";
import { useState } from "react";

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function CustomTabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
      style={{ height: "100%" }}
    >
      {value === index && <Box sx={{ p: 3, height: "100%" }}>{children}</Box>}
    </div>
  );
}

function a11yProps(index: number) {
  return {
    id: `simple-tab-${index}`,
    "aria-controls": `simple-tabpanel-${index}`,
  };
}

interface SelectedFileTabsProps {
  openedFileData: {
    fileUrl: string;
    title: string;
  } | null;
  ocrText: string;
}

const SelectedFileTabs: React.FC<SelectedFileTabsProps> = ({
  openedFileData,
  ocrText,
}) => {
  const { selectedFolder } = useGeneralContext();
  const [value, setValue] = useState(0);
  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };
  return (
    <Box sx={{ width: "100%", height: "100%" }}>
      <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
        <Tabs
          value={value}
          onChange={handleChange}
          aria-label="basic tabs example"
        >
          <Tab label="Document" {...a11yProps(0)} />
          <Tab label="History" {...a11yProps(1)} />
          <Tab label="OCR" {...a11yProps(2)} />
        </Tabs>
      </Box>
      <CustomTabPanel value={value} index={0}>
        {openedFileData?.fileUrl ? (
          <iframe
            style={{ width: "100%", height: "calc(100vh - 120px)" }}
            src={openedFileData.fileUrl}
            title="Document"
          ></iframe>
        ) : (
          <p>There is no Documents</p>
        )}
      </CustomTabPanel>
      <CustomTabPanel value={value} index={1}>
        <LogTable selectedDoc={selectedFolder} type={"documents/groups"} />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={2}>
        {ocrText}
      </CustomTabPanel>
    </Box>
  );
};

export default SelectedFileTabs;
