import React from "react";
import Button from "@mui/material/Button";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import CreateNewFolderIcon from "@mui/icons-material/CreateNewFolder";
import FolderIconFilled from "@mui/icons-material/Folder";
import DocumentIcon from "@mui/icons-material/Description";
import { Modal, Box, Paper } from "@mui/material";
import { levelForms } from "../utils/levelForms";
import groupsService from "../services/groups.service";
import {
  findFolderById,
  getFolderColor,
  updateNodeChildren,
} from "../utils/treeFunctions";
import { TreeNode as PrimeTreeNode } from "primereact/treenode";
import { useGeneralContext } from "../contexts/GeneralContext";
import { Button as PButton } from "primereact/button";

interface ActionMenuProps {
  openLevelCreationMenu: boolean;
  handleLevelClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
  anchorEl: null | HTMLElement;
  handleCloseNewLevelMenu: () => void;
  selectedFolder: any | null;
  setSelectedFolder: React.Dispatch<React.SetStateAction<any | null>>;
  openLevelCreationNaming: boolean;
  handleCloseLevelCreationNaming: () => void;
  lastSelectedLevel: string | null;
  handleCloseFormModal: () => void;
  onClassificationChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  primeTreeNodes: PrimeTreeNode[] | [];
  setPrimeTreeNodes: React.Dispatch<React.SetStateAction<PrimeTreeNode[]>>;
  expandAll: () => void;
  collapseAll: () => void;
}

const ActionMenu: React.FC<ActionMenuProps> = ({
  openLevelCreationMenu,
  openLevelCreationNaming,
  handleLevelClick,
  anchorEl,
  handleCloseLevelCreationNaming,
  handleCloseNewLevelMenu,
  selectedFolder,
  lastSelectedLevel,
  handleCloseFormModal,
  onClassificationChange,
  primeTreeNodes,
  setPrimeTreeNodes,
  expandAll,
  collapseAll,
}) => {
  const {
    setSelectedFolder,
    setFolderPath,
    setLastSelectedLevel,
    setOpenLevelCreationNaming,
    setLoading,
    setFolderDataToRender,
    loggedUserPermissions,
  } = useGeneralContext();

  const getAllowedLevelItems = () => {
    let items: string[] = [];
    if (loggedUserPermissions.includes("add_fond")) items.push("Fond");
    if (loggedUserPermissions.includes("add_structure"))
      items.push("Year", "Structure", "Dosar");
    if (loggedUserPermissions.includes("add_folder")) items.push("Folder");
    return items;
  };

  const createLevelItems = getAllowedLevelItems();

  const handleMenuItemClick = (item: string, index: number) => {
    if (index === 0 && primeTreeNodes.length >= 1) {
      setSelectedFolder(null);
      setFolderPath(undefined);
    }

    if (index === 4 && selectedFolder.data.type !== "year") {
      alert("Kujdes, nuk po e Createn brenda vitit!");
    }
    setLastSelectedLevel(item);
    handleCloseNewLevelMenu();
    setOpenLevelCreationNaming(true);
  };

  const isMenuItemDisabled = (index: number) => {
    if (index === 0) return false;
    if (!selectedFolder) return true;
    if (selectedFolder.data.type === "folder") return true;
    return selectedFolder.data.level >= index + 1;
  };

  const getMenuItemStyles = (index: number, type: string) => {
    const disabled = isMenuItemDisabled(index);
    const color = getFolderColor(type);
    return {
      textDecoration: disabled ? "line-through" : "none",
      pointerEvents: disabled ? "none" : "auto",
      color: disabled ? "#999999" : color,
    };
  };

  const handleFormSubmit = async (formData: any) => {
    try {
      setLoading(true);
      const createdGroup = await groupsService.createGroup(formData);
      const newNode = {
        key: String(createdGroup.data.id),
        label: createdGroup.data.name,
        title: createdGroup.data.title,
        data: createdGroup.data,
        children: [],
      };
      const updatedChildren = [...(selectedFolder?.children || []), newNode];

      const updatedTree = updateNodeChildren(
        primeTreeNodes,
        newNode.key,
        updatedChildren
      );

      setPrimeTreeNodes(updatedTree);

      const updatedParent = findFolderById(updatedTree, Number(newNode.key));
      if (updatedParent) {
        setSelectedFolder(updatedParent);
        setFolderDataToRender(updatedParent.data.items || []);
      }

      alert("Folderi u krijua me sukses!");
    } catch (error: any) {
      console.error("Error submitting form:", error);
      alert("Folderi nuk u krijua!" + error?.message);
    } finally {
      console.log(selectedFolder, "selectedFolderee");
      setLoading(false);
      window.location.reload();
    }
  };

  return loggedUserPermissions.includes("vetem_shikim") ? null : (
    <Box
      sx={{
        width: "100%",
        background: "#fff",
        p: 1,
        m: 0,
        borderBottom: "1px solid #f0f0f0",
        display: "flex",
        alignItems: "center",
        borderRadius: 0,
        gap: 2,
      }}
    >
      <Button
        variant="contained"
        color="primary"
        startIcon={<CreateNewFolderIcon />}
        sx={{
          textTransform: "none",
          backgroundColor: "#007bff",
          "&:hover": {
            backgroundColor: "#0056b3",
          },
          fontWeight: "bold",
          borderRadius: "12px",
          margin: -1,
        }}
        aria-controls={openLevelCreationMenu ? "basic-menu" : undefined}
        aria-haspopup="true"
        aria-expanded={openLevelCreationMenu ? "true" : undefined}
        onClick={(e) => {
          handleLevelClick(e);
          return createLevelItems.length === 0
            ? alert("Ju nuk keni te drejten te Createni Foldere te reja!")
            : null;
        }}
      >
        Create Folder
      </Button>
      <PButton
        icon="pi pi-plus"
        onClick={expandAll}
        size="small"
        text
        tooltip="Hap të gjitha dosjet"
        tooltipOptions={{ position: "top" }}
        style={{
          color: "#007bff",
          cursor: "pointer",
          transition: "color 0.3s",
          // maxWidth: 10
        }}
        onMouseEnter={(e) => (e.currentTarget.style.color = "#0056b3")}
        onMouseLeave={(e) => (e.currentTarget.style.color = "#007bff")}
      />
      <PButton
        icon="pi pi-minus"
        onClick={collapseAll}
        size="small"
        text
        tooltip="Close të gjitha dosjet"
        tooltipOptions={{ position: "top" }}
        style={{
          color: "#007bff",
          cursor: "pointer",
          transition: "color 0.3s",
          // maxWidth: 10
        }}
        onMouseEnter={(e) => (e.currentTarget.style.color = "#0056b3")}
        onMouseLeave={(e) => (e.currentTarget.style.color = "#007bff")}
      />
      {createLevelItems.length > 1 ? (
        <Menu
          id="basic-menu"
          anchorEl={anchorEl}
          open={openLevelCreationMenu}
          onClose={handleCloseNewLevelMenu}
          MenuListProps={{
            "aria-labelledby": "basic-button",
          }}
          sx={{
            "& .MuiPaper-root": {
              borderRadius: "12px",
              boxShadow: "0px 6px 16px rgba(0, 0, 0, 0.15)",
              padding: "8px",
            },
          }}
        >
          {createLevelItems.map((item, index) => (
            <MenuItem
              key={index + 1}
              onClick={() => handleMenuItemClick(item, index)}
              sx={{
                ...getMenuItemStyles(index, item),
                fontSize: "15px",
                fontWeight: "500",
                display: "flex",
                alignItems: "center",
                gap: "10px",
                padding: "10px 20px",
                borderRadius: "8px",
                "&:hover": {
                  backgroundColor: "#e6f7ff",
                },
              }}
              disabled={isMenuItemDisabled(index)}
            >
              {index === createLevelItems.length - 1 ? (
                <DocumentIcon sx={{ fontSize: "22px" }} />
              ) : (
                <FolderIconFilled
                  sx={{
                    fontSize: "22px",
                    color: getMenuItemStyles(index, item).color,
                  }}
                />
              )}
              {item === "Structure" ? "Strukture" : item}
            </MenuItem>
          ))}
        </Menu>
      ) : null}
      <Modal
        open={openLevelCreationNaming}
        onClose={handleCloseLevelCreationNaming}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Paper
          sx={{
            backgroundColor: "white",
            margin: "60px auto",
            padding: "40px",
            maxWidth: "600px",
            borderRadius: "16px",
            boxShadow: "0px 10px 30px rgba(0, 0, 0, 0.2)",
          }}
        >
          {levelForms.map((item) => {
            return lastSelectedLevel === item.title ? (
              <item.component
                key={item.title}
                handleCloseFormModal={handleCloseFormModal}
                handleCancel={handleCloseLevelCreationNaming}
                onClassificationChange={onClassificationChange}
                onSubmit={handleFormSubmit}
              />
            ) : null;
          })}
        </Paper>
      </Modal>
    </Box>
  );
};

export default ActionMenu;
