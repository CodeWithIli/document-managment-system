import React from "react";
import Breadcrumbs from "@mui/material/Breadcrumbs";
import { useGeneralContext } from "../contexts/GeneralContext";
import { Grid } from "@mui/material";
import { TreeNode } from "../types/treenode.type";
import ActionMenu from "./ActionMenu";
interface FolderPathProps {
  handleBreadCrumbClick: (item: TreeNode, index: number) => void;
  handleFilterChange: () => void;
}

const FolderPath: React.FC<FolderPathProps> = ({
  handleBreadCrumbClick,
  handleFilterChange,
}) => {
  const { selectedFolder, folderPath, folderViewTheme } = useGeneralContext();

  function handleClick(event: React.MouseEvent<HTMLDivElement, MouseEvent>) {
    event.preventDefault();
  }

  return (
    <Grid container alignItems="center" sx={{ position: "relative" }} onClick={handleClick}>
      <Breadcrumbs
        aria-label="breadcrumb"
        separator="›"
        sx={{
          "& .MuiBreadcrumbs-separator": { color: "#9e9e9e" },
        }}
      >
        {folderPath !== null &&
          folderPath?.map((node: any, index: number) => (
            <button
              onClick={() => handleBreadCrumbClick(node, index)}
              key={index}
              style={{
                padding: "0.25rem 0.5rem",
                fontSize: "0.875rem",
                fontWeight: 500,
                borderRadius: "0.375rem",
                color:
                  selectedFolder?.data.shortTitle === node?.label
                    ? "#1f2937"
                    : "#4b5563",
                backgroundColor:
                  selectedFolder?.data.shortTitle === node?.label
                    ? "#e5e7eb"
                    : "transparent",
                transition: "background-color 0.2s, color 0.2s",
                cursor: "pointer",
              }}
              onMouseOver={(e) => {
                if (selectedFolder?.data.shortTitle !== node?.label) {
                  e.currentTarget.style.color = "#1f2937";
                  e.currentTarget.style.backgroundColor = "#f3f4f6";
                }
              }}
              onMouseOut={(e) => {
                if (selectedFolder?.data.shortTitle !== node?.label) {
                  e.currentTarget.style.color = "#4b5563";
                  e.currentTarget.style.backgroundColor = "transparent";
                }
              }}
            >
              {node?.label}
            </button>
          ))}
      </Breadcrumbs>
      <button
        onClick={handleFilterChange}
        style={{
          marginLeft: "auto",
          padding: "0.5rem 1rem",
          backgroundColor: "#2563eb",
          color: "white",
          fontSize: "0.875rem",
          fontWeight: 600,
          borderRadius: "0.375rem",
          boxShadow:
            "0 1px 3px rgba(0, 0, 0, 0.1), 0 1px 2px rgba(0, 0, 0, 0.06)",
          transition: "background-color 0.2s",
          cursor: "pointer",
        }}
        onMouseOver={(e) => {
          e.currentTarget.style.backgroundColor = "#1d4ed8";
        }}
        onMouseOut={(e) => {
          e.currentTarget.style.backgroundColor = "#2563eb";
        }}
      >
        {folderViewTheme === "list" ? "Grid" : "List"}
      </button>
      {/* Subtle horizontal line */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: -2,
          height: "1px",
          background: "linear-gradient(to right, #e0e7ef 60%, #f3f4f6 100%)",
          opacity: 0.5,
          pointerEvents: "none",
        }}
      />
    </Grid>
  );
};

export default FolderPath;
