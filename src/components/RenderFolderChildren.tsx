import {
  Grid,
  List,
  CircularProgress,
  Box,
  Typography,
  IconButton,
  useTheme,
  Drawer,
} from "@mui/material";
import FolderIconFilled from "@mui/icons-material/Folder";
import { TreeNode } from "../types/treenode.type";
import SelectedFileTabs from "./SelectedFileTabs";
import React, { useState, useCallback } from "react";
import DocumentIcon from "@mui/icons-material/Description";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import CloseIcon from "@mui/icons-material/Close";
import { getFolderColor } from "../utils/treeFunctions";
import { useGeneralContext } from "../contexts/GeneralContext";
import FolderPath from "./FolderPath";

interface RenderFolderChildrenProps {
  folderViewTheme: "list" | "grid";
  loading: boolean;
  handleFolderDoubleClick: (item: TreeNode, e: React.MouseEvent) => void;
  handleBreadCrumbClick: (node: any, index: number) => void;
  handleFilterChange: () => void;
  fileViewerOpened: boolean;
  setFileViewerOpened: React.Dispatch<React.SetStateAction<boolean>>;
  folderDataToRender: TreeNode[];
  openedFileData: {
    fileUrl: string;
    title: string;
  } | null;
  ocrText: string;
}

const RenderFolderChildren: React.FC<RenderFolderChildrenProps> = ({
  folderViewTheme,
  loading,
  handleFolderDoubleClick,
  handleBreadCrumbClick,
  handleFilterChange,
  fileViewerOpened,
  setFileViewerOpened,
  folderDataToRender,
  openedFileData,
  ocrText,
}) => {
  const { selectedFolder } = useGeneralContext();
  const theme = useTheme();

  const handleDrawerClose = () => {
    setFileViewerOpened(false);
  };

  const dataToRender = Object.values(folderDataToRender).filter(
    (folder) => folder && typeof folder === "object" && "isDirectory" in folder
  );

  return (
    <>
      <FolderPath
        handleBreadCrumbClick={handleBreadCrumbClick}
        handleFilterChange={handleFilterChange}
      />
      {loading && !selectedFolder?.data.id && (
        <Box
          style={{
            display: "flex",
            justifyContent: "center",
            padding: "24px",
          }}
        >
          <CircularProgress />
        </Box>
      )}

      {folderViewTheme === "grid" ? (
        <Grid
          container
          spacing={0}
          sx={{
            p: 1,
            m: 0,
            width: "100%",
            background: "transparent",
            rowGap: 3,
          }}
        >
          {dataToRender.map((folder: any) => (
            <Grid
              item
              key={folder.id}
              xs={6}
              sm={4}
              md={3}
              lg={2}
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
              }}
            >
              <Box
                sx={{
                  width: 90,
                  p: 0,
                  borderRadius: 2.5,
                  background: "#fff",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "none",
                  cursor: "pointer",
                  transition:
                    "box-shadow 0.18s, transform 0.18s, background 0.18s",
                  "&:hover": {
                    transform: "translateY(-2px) scale(1.06)",
                  },
                }}
                onDoubleClick={(e) => handleFolderDoubleClick(folder, e)}
              >
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    borderRadius: "50%",
                    mb: 0.5,
                    transition:
                      "box-shadow 0.18s, transform 0.18s, background 0.18s",
                    "&:hover": {
                      transform: "translateY(-2px) scale(1.06)",
                    },
                  }}
                >
                  {loading && selectedFolder?.data.id === folder.id ? (
                    <CircularProgress size={82} />
                  ) : folder.isDirectory ? (
                    <FolderIconFilled
                      sx={{
                        color: getFolderColor(folder.type),
                        fontSize: 82,
                      }}
                    />
                  ) : (
                    <DocumentIcon
                      sx={{
                        color: theme.palette.text.secondary,
                        fontSize: 78,
                      }}
                    />
                  )}
                </Box>
                <Typography
                  variant="body2"
                  sx={{
                    fontWeight: 600,
                    textAlign: "center",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                    fontSize: 18,
                    color: theme.palette.text.primary,
                    maxWidth: "100%",
                    mt: -1,
                  }}
                  title={folder.title}
                >
                  {folder.title}
                </Typography>
                <Typography
                  variant="caption"
                  sx={{
                    textAlign: "center",
                    color: theme.palette.text.secondary,
                    fontSize: 12,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  {(() => {
                    const type = folder.type || folder.data?.type;
                    if (type === "year") return "Year";
                    if (type === "folder") return "Folder";
                    if (type === "structure") return "Strukturë";
                    if (type === "dosar") return "Dosar";
                    if (!type) return "Dokument";
                    return type ? type : "";
                  })()}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      ) : (
        <List
          sx={{
            p: 1,
            m: 0,
            width: "100%",
            background: "transparent",
          }}
        >
          {dataToRender.length === 0 && !loading && (
            <Box sx={{ textAlign: "center", py: 3 }}>
              <Typography
                variant="body1"
                sx={{ color: theme.palette.text.secondary }}
              >
                There is no Folders!
              </Typography>
            </Box>
          )}
          {dataToRender.map((folder: any) => (
            <Box
              key={folder.id}
              sx={{
                mb: 2,
                display: "flex",
                alignItems: "center",
                borderRadius: 2.5,
                background: "#fff",
                boxShadow: "none",
                transition:
                  "box-shadow 0.18s, transform 0.18s, background 0.18s",
                cursor: "pointer",
                px: 2,
                py: 1.2,
                "&:hover": {
                  boxShadow: "0 2px 8px 0 rgba(60,72,88,0.08)",
                  transform: "translateY(-1px) scale(1.01)",
                  background: "#f9f9f9",
                },
              }}
              onDoubleClick={(e) => handleFolderDoubleClick(folder, e)}
            >
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  borderRadius: "50%",
                  background: "none",
                  mr: 2,
                  minWidth: 48,
                  minHeight: 48,
                }}
              >
                {loading && selectedFolder?.data.id === folder.id ? (
                  <CircularProgress size={32} />
                ) : folder.isDirectory ? (
                  <FolderIconFilled
                    sx={{
                      color: getFolderColor(folder.type),
                      fontSize: 38,
                    }}
                  />
                ) : (
                  <DocumentIcon
                    sx={{
                      color: theme.palette.text.secondary,
                      fontSize: 34,
                    }}
                  />
                )}
              </Box>
              <Box sx={{ flex: 1, minWidth: 0 }}>
                <Typography
                  variant="body2"
                  sx={{
                    fontWeight: 600,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                    fontSize: 17,
                    color: theme.palette.text.primary,
                  }}
                  title={folder.title}
                >
                  {folder.title}
                </Typography>
                <Typography
                  variant="caption"
                  sx={{
                    color: theme.palette.text.secondary,
                    fontSize: 12,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  {(() => {
                    const type = folder.type || folder.data?.type;
                    if (type === "year") return "Year";
                    if (type === "folder") return "Folder";
                    if (type === "structure") return "Strukturë";
                    if (type === "dosar") return "Dosar";
                    if (!type) return "Dokument";
                    return type ? type : "";
                  })()}
                </Typography>
              </Box>
              {folder.isDirectory && (
                <ChevronRightIcon
                  sx={{ color: theme.palette.action.active, ml: 1 }}
                />
              )}
            </Box>
          ))}
        </List>
      )}

      <Drawer
        anchor="right"
        open={fileViewerOpened}
        onClose={handleDrawerClose}
        PaperProps={{
          style: {
            width: "60%",
            backgroundColor: theme.palette.background.default,
          },
        }}
      >
        <Box
          style={{
            display: "flex",
            flexDirection: "column",
            height: "100%",
          }}
        >
          <Box
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "16px",
              borderBottom: `1px solid ${theme.palette.divider}`,
              backgroundColor: theme.palette.background.paper,
            }}
          >
            <Typography variant="h6">
              {openedFileData?.fileUrl?.replace(/\\/g, "/").split("/").at(-1)}
            </Typography>
            <IconButton onClick={handleDrawerClose}>
              <CloseIcon />
            </IconButton>
          </Box>
          <Box
            style={{
              flexGrow: 1,
              overflow: "auto",
            }}
          >
            <SelectedFileTabs
              openedFileData={openedFileData}
              ocrText={ocrText}
            />
          </Box>
        </Box>
      </Drawer>
    </>
  );
};

export default RenderFolderChildren;
