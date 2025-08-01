import {
  Alert,
  Box,
  Breadcrumbs,
  CircularProgress,
  Grid,
  IconButton,
  Modal,
  Snackbar,
  Typography,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { Tree } from "primereact/tree";
import { TreeNode as PrimeTreeNode } from "primereact/treenode";
import ActionMenu from "../components/ActionMenu";
import dummyFolders from "../store/dummyFolders";
import { useGeneralContext } from "../contexts/GeneralContext";
import {
  convertToPrimeTreeNodes,
  findFolderPath,
  findParentNode,
  getFolderColor,
  updateNodeChildren,
} from "../utils/treeFunctions";
import RenderFolderChildren from "../components/RenderFolderChildren";
import groupsService from "../services/groups.service";
import FolderIconFilled from "@mui/icons-material/Folder";
import DocumentIcon from "@mui/icons-material/Description";
import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined";
import EditIcon from "@mui/icons-material/BorderColor";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import Popover from "@mui/material/Popover";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import { PrimeNode, TreeNode } from "../types/treenode.type";
import EditFileForm from "../modules/FileForm/EditFileForm";
import TextField from "@mui/material/TextField";
interface GroupsTreeResponse {
  data: unknown;
  status: string;
}

const FileExplorer = () => {
  const [primeTreeNodes, setPrimeTreeNodes] = useState<PrimeTreeNode[]>([]);
  const [expandedKeys, setExpandedKeys] = useState<{ [key: string]: boolean }>(
    {}
  );
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [showAlert, setShowAlert] = useState<boolean>(false);
  const [fileViewerOpened, setFileViewerOpened] = useState(false);
  const [openedFileData, setOpenedFileData] = useState<{
    fileUrl: string;
    title: string;
  } | null>(null);
  const [ocrText, setOcrText] = useState<string>("");
  const [hoveredOverTreeNode, setHoveredOverTreeNode] = useState<string | null>(
    null
  );
  const [treeNodeActionMenuEL, setTreeNodeActionMenuEL] =
    useState<null | HTMLElement>(null);
  const [treeNodeKey, setTreeNodeKey] = useState<string | null>(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [filteredTreeNodes, setFilteredTreeNodes] = useState<PrimeTreeNode[]>(
    []
  );

  const {
    selectedFolder,
    setSelectedFolder,
    lastSelectedLevel,
    setNewCreatedFolderName,
    openLevelCreationNaming,
    setOpenLevelCreationNaming,
    anchorEl,
    setAnchorEl,
    setFolderPath,
    folderViewTheme,
    folderPath,
    setFolderViewTheme,
    folderDataToRender,
    setFolderDataToRender,
    setLoading,
    loading,
  } = useGeneralContext();

  useEffect(() => {
    getAllFolders();
  }, []);

  const getAllFolders = async () => {
    try {
      setLoading(true);
      const groups = await groupsService.getGroupsTree();
      if (groups && groups.data) {
        const groupsAsTreeNodes = convertToPrimeTreeNodes(groups.data);
        setPrimeTreeNodes(groupsAsTreeNodes);
      } else {
        // Use dummy data if API returns no data
        setPrimeTreeNodes(dummyFolders);
      }
    } catch (error) {
      console.error(error);
      // Use dummy data if API request fails
      setPrimeTreeNodes(dummyFolders);
    } finally {
      setLoading(false);
    }
  };

  const fetchGroupTree = async (
    parentId: number
  ): Promise<GroupsTreeResponse | null> => {
    try {
      return await groupsService.getGroupsTree(parentId);
    } catch (error) {
      console.error("Error fetching group tree", error);
      return null;
    }
  };

  const handleTreeNodeClick = async (node: PrimeNode) => {
    try {
      setLoading(true);
      setSelectedFolder(node);

      let groupTreeData: PrimeTreeNode[] | [] = [];
      let children: PrimeTreeNode[] | [] = [...node.children];

      if (!node.data.isDirectory) {
        setFileViewerOpened(true);
        setOpenedFileData({
          fileUrl:
            node && node.data.url
              ? `${process.env.REACT_APP_API_URL}${node.data.url}`
              : "no-url",
          title: node.data.title,
        });
        const parentNode = findParentNode(primeTreeNodes, node.key);
        setOcrText(
          parentNode?.data.ocrText ?? "This folder has no generated OCR!"
        );
        return;
      }

      if (node.children.length === 0) {
        if (node.data.type === "folder" && node.data.items) {
          children = Object.values(node.data.items).map((folder: TreeNode) => ({
            key: folder.id,
            label: folder.name,
            title: folder.title,
            isDirectory: folder.isDirectory,
            data: folder,
            children: [],
          }));
        } else {
          const groupTree = await fetchGroupTree(node.data?.id);
          if (groupTree?.data) {
            children = Object.values(groupTree.data).map(
              (folder: TreeNode) => ({
                key: folder.id,
                label: folder.name,
                title: folder.title,
                isDirectory: folder.isDirectory,
                data: folder,
                children: [],
              })
            );
          }
        }

        if (children.length > 0) {
          const updatedTree = updateNodeChildren(
            primeTreeNodes,
            node.key,
            children
          );
          setPrimeTreeNodes(updatedTree);
          groupTreeData = children;
        }
      }

      if (
        node.data.type === "year" &&
        node.children &&
        node.children.every((child) => child.data.type !== "folder")
      ) {
        const groupTree = await fetchGroupTree(node.data?.id);

        if (groupTree?.data) {
          const newChildren = Object.values(groupTree.data).map(
            (folder: TreeNode) => ({
              key: folder.id,
              label: folder.name,
              title: folder.title,
              isDirectory: folder.isDirectory,
              data: folder,
              children: [],
            })
          );
          children = [...newChildren, ...(node.children || [])];

          const updatedTree = updateNodeChildren(
            primeTreeNodes,
            node.key,
            children
          );
          setPrimeTreeNodes(updatedTree);
          groupTreeData = children;
        }
      }

      const childrenToRender =
        (children.length ?? 0) > 0
          ? children.map((child: any) => child.data)
          : groupTreeData;

      setFolderDataToRender(childrenToRender);

      const folderPath = findFolderPath(primeTreeNodes, node.key) ?? undefined;
      setFolderPath(folderPath);
    } catch (error) {
      console.error("Error in handleTreeNodeClick:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleBreadCrumbClick = async (node: PrimeNode, index: number) => {
    try {
      setLoading(true);
      setSelectedFolder(node);

      let groupTreeData: PrimeTreeNode[] | [] = [];
      let children: any[] | [] = [];

      if (!node.data?.items || node.data.items?.length === 0) {
        if (node.data.type === "folder" && node.data.items) {
          children = Object.values(node.data.items).map((folder: TreeNode) => ({
            key: folder.id,
            label: folder.name,
            title: folder.title,
            isDirectory: folder.isDirectory,
            data: folder,
            children: [],
          }));
        } else {
          const groupTree = await fetchGroupTree(node.data?.id);
          if (groupTree?.data) {
            children = Object.values(groupTree.data).map(
              (folder: TreeNode) => ({
                key: folder.id,
                label: folder.name,
                title: folder.title,
                isDirectory: folder.isDirectory,
                data: folder,
                children: [],
              })
            );
          }
        }

        if (children.length > 0) {
          const updatedTree = updateNodeChildren(
            primeTreeNodes,
            node.key,
            children
          );
          setPrimeTreeNodes(updatedTree);
          groupTreeData = children;
        }
      }

      if (
        node.data.type === "year" &&
        node.data.items &&
        node.data.items.every((item: any) => item.type !== "folder")
      ) {
        const groupTree = await fetchGroupTree(node.data?.id);

        if (groupTree?.data) {
          const newChildren = Object.values(groupTree.data).map(
            (folder: TreeNode) => ({
              key: folder.id,
              label: folder.name,
              title: folder.title,
              isDirectory: folder.isDirectory,
              data: folder,
              children: [],
            })
          );
          children = [...newChildren, ...(node.children || [])];
        }
      }

      const childrenToRender =
        (children.length ?? 0) > 0
          ? children.map((child: any) => child.data)
          : groupTreeData && groupTreeData.length > 0
          ? groupTreeData
          : node.data.items || [];

      setFolderDataToRender(childrenToRender);

      const newFolderPath = folderPath?.slice(0, index + 1) ?? undefined;
      setFolderPath(newFolderPath);

      if (fileViewerOpened) {
        setFileViewerOpened(false);
      }
    } catch (error) {
      console.error("Error navigatiing via breadcrumb:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleFolderDoubleClick = async (node: any, e: React.MouseEvent) => {
    try {
      setLoading(true);
      setSelectedFolder({
        children: node.items,
        data: node,
        label: node.label,
        title: node.title,
      });

      if (!node.isDirectory) {
        setFileViewerOpened(true);
        setOpenedFileData({
          fileUrl:
            node && node.data.url
              ? `${process.env.REACT_APP_API_URL}${node.data.url}`
              : "no-url",
          title: node.title,
        });
        const parentNode = findParentNode(primeTreeNodes, String(node.id));
        setOcrText(
          parentNode?.data.ocrText ?? "Kjo dosje nuk ka OCR te gjeneruar!"
        );
        return;
      }

      let childrenToRender: TreeNode[] = [];
      let updatedTree: PrimeTreeNode[] = [];

      if (node.items?.length === 0) {
        const groupTree = await fetchGroupTree(node.key ? node.key : node.id);

        if (groupTree?.data) {
          const items = Object.values(groupTree.data).map((folder) => ({
            key: folder.id,
            label: folder.name,
            title: folder.title,
            isDirectory: folder.isDirectory,
            data: folder,
            children: [],
          }));

          if (items.length > 0) {
            updatedTree = updateNodeChildren(
              primeTreeNodes,
              String(node.id),
              items
            );

            setPrimeTreeNodes(updatedTree);
            childrenToRender = items.map((child) => child.data);
          }
        }
      } else {
        try {
          if (node.items) {
            childrenToRender = node.items.map((child: TreeNode) => ({
              key: child.id,
              label: child.name,
              title: child.title,
              isDirectory: child.isDirectory,
              data: child,
              children: [],
            }));
          } else if (node.data?.items) {
            childrenToRender = node.data.items.map((child: TreeNode) => ({
              key: child.id,
              label: child.name,
              title: child.title,
              isDirectory: child.isDirectory,
              data: child,
              children: [],
            }));
          }
        } catch (err) {
          console.error("Error processing node items:", err);
          if (node.data?.items) {
            childrenToRender = node.data.items.map((child: TreeNode) => ({
              key: child.id,
              label: child.name,
              title: child.title,
              isDirectory: child.isDirectory,
              data: child,
              children: [],
            }));
          }
        }
      }

      if (
        node.type === "year" &&
        node.items &&
        node.items.every((item: any) => item.type !== "folder")
      ) {
        const groupTree = await fetchGroupTree(node.id);

        if (groupTree?.data) {
          const newChildren = Object.values(groupTree.data).map(
            (folder: TreeNode) => ({
              key: folder.id,
              label: folder.name,
              title: folder.title,
              isDirectory: folder.isDirectory,
              data: folder,
              children: [],
            })
          );
          childrenToRender = [...newChildren, ...(node.items || [])];

          updatedTree = updateNodeChildren(primeTreeNodes, String(node.id), [
            ...newChildren,
            ...(node.items || []),
          ]);
          setPrimeTreeNodes(updatedTree);
        }
      }

      setFolderDataToRender(childrenToRender);

      const newFolderPath =
        findFolderPath(
          updatedTree.length === 0 ? primeTreeNodes : updatedTree,
          String(node.id)
        ) ?? folderPath;

      setFolderPath(newFolderPath);
    } catch (error) {
      console.error("handleFolderDoubleClick error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleCloseFormModal = () => {
    setOpenLevelCreationNaming(false);
    setNewCreatedFolderName(undefined);
    setAnchorEl(null);
  };

  const onClassificationChange = () => {};

  const handleFilterChange = () => {
    setFolderViewTheme((prevTheme) => (prevTheme === "list" ? "grid" : "list"));
  };

  const handleLevelClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleCloseNewLevelMenu = () => {
    setAnchorEl(null);
  };

  const handleCloseLevelCreationNaming = () => {
    setOpenLevelCreationNaming(false);
    setNewCreatedFolderName(undefined);
  };

  const expandAll = () => {
    const expandedNodes: { [key: string]: boolean } = {};

    const addExpandedKeys = (nodes: PrimeTreeNode[]) => {
      nodes.forEach((node) => {
        if (node.key) {
          expandedNodes[node.key] = true;
        }
        if (node.children && node.children.length > 0) {
          addExpandedKeys(node.children);
        }
      });
    };

    addExpandedKeys(primeTreeNodes);
    setExpandedKeys(expandedNodes);
  };

  const collapseAll = () => {
    setExpandedKeys({});
  };

  const handleTreeNodeMenuOpen = (
    event: React.MouseEvent<HTMLElement>,
    nodeKey: string
  ) => {
    setTreeNodeActionMenuEL(event.currentTarget);
    setTreeNodeKey(nodeKey);
  };

  const handleTreeNodeMenuClose = () => {
    setTreeNodeActionMenuEL(null);
    setTreeNodeKey(null);
  };

  const handleEditTreeNode = () => {
    setShowEditModal(true);
    handleTreeNodeMenuClose();
  };

  const handleDeleteTreeNode = () => {
    setShowDeleteModal(true);
    handleTreeNodeMenuClose();
  };

  const confirmDeleteTreeNode = async () => {
    try {
      setLoading(true);
      if (selectedFolder?.key) {
        await groupsService.deleteGroup(selectedFolder.key);
        setShowDeleteModal(false);
        setSelectedFolder(null);
        setFolderPath([]);
        await getAllFolders();
      }
    } catch (error: any) {
      console.error("Error deleting tree node:", error);
      setLoading(false);
      setShowDeleteModal(false);
      alert(`${error.response?.data?.status?.message}`);
    } finally {
      setLoading(false);
    }
  };

  const renderEditForm = (type: string | undefined) => {
    const handleSuccess = async () => {
      setShowEditModal(false);
      await getAllFolders();
    };
    // Only allow editing folders and files
    if (type === "folder") {
      return (
        <EditFileForm
          handleCancel={() => setShowEditModal(false)}
          data={selectedFolder?.data}
          onSuccess={handleSuccess}
        />
      );
    }
    if (type === "file") {
      return (
        <EditFileForm
          handleCancel={() => setShowEditModal(false)}
          data={selectedFolder?.data}
          onSuccess={handleSuccess}
        />
      );
    }
    return <h1>Edit</h1>;
  };

  const nodeTemplate = (node: any) => {
    const iconColor = getFolderColor(
      node.data?.type ?? node.type,
      node.data?.isDirectory ?? node.isDirectory
    );

    return (
      <div
        style={{
          marginLeft: `${(node.data?.level ?? 3) * 8}px`,
          display: "flex",
          alignItems: "center",
          padding: "4px 0",
          width: "100%",
          position: "relative",
        }}
        onMouseEnter={() => setHoveredOverTreeNode(String(node.data.id))}
        onMouseLeave={() => setHoveredOverTreeNode(null)}
      >
        {iconColor === "#000000" ? (
          <DocumentIcon sx={{ color: iconColor, marginRight: "8px" }} />
        ) : (
          <FolderIconFilled sx={{ color: iconColor, marginRight: "8px" }} />
        )}
        <span style={{ flex: 1 }}>{node.label}</span>
        {hoveredOverTreeNode === String(node?.data?.id || node.key) && (
          <IconButton
            sx={{ margin: 0, padding: 0 }}
            size="small"
            onClick={(e) => {
              e.stopPropagation();
              handleTreeNodeMenuOpen(e, String(node?.data?.id || node.key));
            }}
          >
            <MoreVertIcon fontSize="small" />
          </IconButton>
        )}
        <Popover
          open={
            treeNodeKey === String(node?.data?.id || node.key) &&
            Boolean(treeNodeActionMenuEL)
          }
          anchorEl={treeNodeActionMenuEL}
          onClose={handleTreeNodeMenuClose}
          anchorOrigin={{
            vertical: "center",
            horizontal: "right",
          }}
          transformOrigin={{
            vertical: "center",
            horizontal: "left",
          }}
        >
          <List dense disablePadding>
            <ListItemButton onClick={handleEditTreeNode}>
              <ListItemIcon>
                <EditIcon fontSize="small" color="primary" />
              </ListItemIcon>
              <ListItemText sx={{ marginLeft: -3 }} primary="Edito" />
            </ListItemButton>
            <ListItemButton onClick={handleDeleteTreeNode}>
              <ListItemIcon>
                <DeleteOutlinedIcon fontSize="small" color="error" />
              </ListItemIcon>
              <ListItemText primary="Fshij" sx={{ marginLeft: -3 }} />
            </ListItemButton>
          </List>
        </Popover>
      </div>
    );
  };

  useEffect(() => {
    if (!searchTerm) {
      setFilteredTreeNodes(primeTreeNodes);
      setExpandedKeys({});
    } else {
      const filtered = filterTreeNodes(primeTreeNodes, searchTerm);

      const collectExpandedKeys = (
        nodes: PrimeTreeNode[],
        parents: string[] = [],
        expanded: Record<string, boolean> = {}
      ) => {
        nodes.forEach((node) => {
          if (
            node.label?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            node.data?.title?.toLowerCase().includes(searchTerm.toLowerCase())
          ) {
            parents.forEach((key) => (expanded[key] = true));
          }
          if (node.children && node.children.length > 0) {
            const nextParents =
              typeof node.key === "string" ? [...parents, node.key] : parents;
            collectExpandedKeys(node.children, nextParents, expanded);
          }
        });
        return expanded;
      };
      const expanded = collectExpandedKeys(filtered);
      setFilteredTreeNodes(filtered);
      setExpandedKeys((prev) => ({ ...prev, ...expanded }));
    }
  }, [searchTerm, primeTreeNodes]);

  const getAllNodeChildren = (node: PrimeTreeNode): PrimeTreeNode[] => {
    let children = node.children || [];
    if (Array.isArray(node.data?.items) && node.data.items.length > 0) {
      const itemsAsNodes = node.data.items.map((item: any) => ({
        key: String(item.id),
        label: item.name,
        title: item.title,
        data: item,
        children: item.items
          ? item.items.map((child: any) => ({
              key: String(child.id),
              label: child.name,
              title: child.title,
              data: child,
              children: [],
            }))
          : [],
      }));
      const existingKeys = new Set(children.map((c) => c.key));
      children = [
        ...children,
        ...itemsAsNodes.filter(
          (item: PrimeTreeNode) => !existingKeys.has(item.key)
        ),
      ];
    }
    return children;
  };

  const nodeNameMatches = (node: PrimeTreeNode, searchTerm: string) =>
    node.label?.toLowerCase().includes(searchTerm) ||
    node.data?.title?.toLowerCase().includes(searchTerm);

  const filterTreeNodes = (
    nodes: PrimeTreeNode[],
    searchTerm: string
  ): PrimeTreeNode[] => {
    if (!searchTerm) return nodes;
    const lowerCaseSearchTerm = searchTerm.toLowerCase();
    return nodes
      .map((node) => {
        const nodeChildren = getAllNodeChildren(node);
        const filteredChildren = filterTreeNodes(
          nodeChildren,
          lowerCaseSearchTerm
        );
        if (
          nodeNameMatches(node, lowerCaseSearchTerm) ||
          filteredChildren.length > 0
        ) {
          return { ...node, children: filteredChildren };
        }
        return null;
      })
      .filter(Boolean) as PrimeTreeNode[];
  };

  return (
    <div
      style={{ backgroundColor: "#ffffff", color: "#000000", height: "100vh" }}
    >
      <Modal open={showDeleteModal} onClose={() => setShowDeleteModal(false)}>
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            background: "#fff",
            padding: 32,
            borderRadius: 12,
            boxShadow: "0 6px 24px rgba(0,0,0,0.18)",
            minWidth: 360,
            maxWidth: "90vw",
            outline: "none",
          }}
        >
          <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
            A jeni te sigurt qe doni te fshini kete dosje?
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Ky veprim nuk mund te kthehet!
          </Typography>
          <div style={{ display: "flex", justifyContent: "flex-end", gap: 12 }}>
            <button
              onClick={() => setShowDeleteModal(false)}
              style={{
                padding: "8px 20px",
                borderRadius: 6,
                border: "1px solid #bdbdbd",
                background: "#f5f5f5",
                color: "#333",
                fontWeight: 500,
                cursor: "pointer",
                transition: "background 0.2s",
              }}
            >
              Anulo
            </button>
            <button
              style={{
                padding: "8px 20px",
                borderRadius: 6,
                border: "none",
                background: "#d32f2f",
                color: "#fff",
                fontWeight: 600,
                cursor: "pointer",
                transition: "background 0.2s",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
              onClick={() => confirmDeleteTreeNode()}
              disabled={loading}
            >
              {loading ? (
                <CircularProgress color="inherit" size={24} />
              ) : (
                "Fshij"
              )}
            </button>
          </div>
        </div>
      </Modal>
      <Modal open={showEditModal} onClose={() => setShowEditModal(false)}>
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            background: "#fff",
            padding: 32,
            borderRadius: 12,
            boxShadow: "0 6px 24px rgba(0,0,0,0.18)",
            minWidth: 360,
            maxWidth: "90vw",
            outline: "none",
          }}
        >
          <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
            Modifiko
          </Typography>
          {renderEditForm(selectedFolder?.data.type)}
        </div>
      </Modal>
      <Grid
        container
        sx={{
          flex: 1,
          height: "100vh",
          overflow: "hidden",
        }}
      >
        <Grid
          item
          xs={2}
          sx={{
            height: "100%",
            overflow: "hidden",
            borderRight: `1px solid #e0e0e0`,
            display: "flex",
            flexDirection: "column",
            background: "#fff",
            padding: 0,
          }}
        >
          <Box
            sx={{
              width: "100%",
              background: "#fff",
              p: 1,
              m: 0,
              borderBottom: "1px solid #f0f0f0",
              display: "flex",
              alignItems: "center",
            }}
          >
            <ActionMenu
              anchorEl={anchorEl}
              handleCloseLevelCreationNaming={handleCloseLevelCreationNaming}
              handleCloseNewLevelMenu={handleCloseNewLevelMenu}
              handleLevelClick={handleLevelClick}
              lastSelectedLevel={lastSelectedLevel}
              openLevelCreationMenu={Boolean(anchorEl)}
              openLevelCreationNaming={openLevelCreationNaming}
              selectedFolder={selectedFolder}
              setSelectedFolder={setSelectedFolder}
              handleCloseFormModal={handleCloseFormModal}
              onClassificationChange={onClassificationChange}
              primeTreeNodes={primeTreeNodes}
              setPrimeTreeNodes={setPrimeTreeNodes}
              collapseAll={collapseAll}
              expandAll={expandAll}
            />
          </Box>
          <Box
            sx={{
              width: "100%",
              background: "#fff",
              px: 1,
              py: 1,
              borderBottom: "1px solid #f0f0f0",
            }}
          >
            <TextField
              size="small"
              variant="outlined"
              placeholder="Search Folder..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              sx={{ width: "100%" }}
              inputProps={{ style: { padding: "6px 8px", fontSize: 14 } }}
            />
          </Box>
          <Box
            sx={{ flex: 1, overflow: "auto", p: 0, m: 0, background: "#fff" }}
          >
            <Tree
              value={filteredTreeNodes}
              expandedKeys={expandedKeys}
              selectionMode="single"
              onToggle={(e) => setExpandedKeys(e.value)}
              onSelect={(e) => handleTreeNodeClick(e.node as PrimeNode)}
              nodeTemplate={nodeTemplate}
              loading={loading}
              filterMode="lenient"
              filterValue={searchTerm}
              style={{
                width: "100%",
                background: "transparent",
                border: "none",
                padding: 0,
                margin: 0,
              }}
            />
          </Box>
        </Grid>
        <Grid
          item
          xs
          sx={{
            height: "100%",
            overflowY: "auto",
            padding: "16px",
            position: "relative",
            backgroundColor: "#fff",
          }}
        >
          <RenderFolderChildren
            handleBreadCrumbClick={handleBreadCrumbClick}
            handleFilterChange={handleFilterChange}
            ocrText={ocrText}
            openedFileData={openedFileData}
            setFileViewerOpened={setFileViewerOpened}
            fileViewerOpened={fileViewerOpened}
            loading={loading}
            folderDataToRender={folderDataToRender}
            folderViewTheme={folderViewTheme}
            handleFolderDoubleClick={handleFolderDoubleClick}
          />
        </Grid>
      </Grid>
      <Snackbar
        open={showAlert}
        autoHideDuration={4000}
        onClose={() => setShowAlert(false)}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      >
        <Alert
          onClose={() => setShowAlert(false)}
          severity="success"
          variant="filled"
          sx={{ width: "100%" }}
        >
          Item created successfully!
        </Alert>
      </Snackbar>
    </div>
  );
};

export default FileExplorer;
