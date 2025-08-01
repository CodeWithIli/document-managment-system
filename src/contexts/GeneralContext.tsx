import React, { createContext, useContext, useState } from "react";
import { TreeNode as PrimeTreeNode } from "primereact/treenode";
import { PrimeNode, TreeNode } from "../types/treenode.type";

interface GeneralContextProps {
  selectedFolder: PrimeNode | null;
  setSelectedFolder: React.Dispatch<React.SetStateAction<any | null>>;
  folderPath: PrimeTreeNode[] | undefined;
  setFolderPath: React.Dispatch<
    React.SetStateAction<PrimeTreeNode[] | undefined>
  >;
  folderViewTheme: "list" | "grid";
  setFolderViewTheme: React.Dispatch<React.SetStateAction<"list" | "grid">>;
  lastSelectedLevel: string | null;
  setLastSelectedLevel: React.Dispatch<React.SetStateAction<string | null>>;
  newCreatedFolderName: string | undefined;
  setNewCreatedFolderName: React.Dispatch<
    React.SetStateAction<string | undefined>
  >;
  openLevelCreationNaming: boolean;
  setOpenLevelCreationNaming: React.Dispatch<React.SetStateAction<boolean>>;
  anchorEl: null | HTMLElement;
  setAnchorEl: React.Dispatch<React.SetStateAction<null | HTMLElement>>;
  nrOfLevelCreation: number | undefined;
  setNrOfLevelCreation: React.Dispatch<
    React.SetStateAction<number | undefined>
  >;
  folderDataToRender: TreeNode[] | [];
  setFolderDataToRender: React.Dispatch<React.SetStateAction<TreeNode[] | []>>;
  loading: boolean;
  setLoading: React.Dispatch<React.SetStateAction<boolean>>;
  loggedUserPermissions: string[];
}

const GeneralContext = createContext<GeneralContextProps | undefined>(
  undefined
);

export const GeneralProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [selectedFolder, setSelectedFolder] = useState<any | null>(null);
  const [folderPath, setFolderPath] = useState<PrimeTreeNode[] | undefined>(
    undefined
  );
  const [folderViewTheme, setFolderViewTheme] = useState<"list" | "grid">(
    "list"
  );
  const [lastSelectedLevel, setLastSelectedLevel] = useState<string | null>(
    null
  );
  const [newCreatedFolderName, setNewCreatedFolderName] = useState<
    string | undefined
  >(undefined);
  const [openLevelCreationNaming, setOpenLevelCreationNaming] =
    useState<boolean>(false);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [nrOfLevelCreation, setNrOfLevelCreation] = useState<
    number | undefined
  >(undefined);
  const [folderDataToRender, setFolderDataToRender] = useState<TreeNode[] | []>(
    []
  );
  const [loading, setLoading] = useState<boolean>(false);

  const user = JSON.parse(window.localStorage.getItem("user") || "{}");
  const loggedUserPermissions = user.userRoles
    ? user.userRoles.flatMap((role: any) => role.role.permissions)
    : [];

  return (
    <GeneralContext.Provider
      value={{
        selectedFolder,
        setSelectedFolder,
        folderPath,
        setFolderPath,
        folderViewTheme,
        setFolderViewTheme,
        lastSelectedLevel,
        setLastSelectedLevel,
        newCreatedFolderName,
        setNewCreatedFolderName,
        openLevelCreationNaming,
        setOpenLevelCreationNaming,
        anchorEl,
        setAnchorEl,
        nrOfLevelCreation,
        setNrOfLevelCreation,
        folderDataToRender,
        setFolderDataToRender,
        loading,
        setLoading,
        loggedUserPermissions
      }}
    >
      {children}
    </GeneralContext.Provider>
  );
};

export const useGeneralContext = (): GeneralContextProps => {
  const context = useContext(GeneralContext);
  if (context === undefined) {
    throw new Error("useContext must be used within a TreeProvider");
  }
  return context;
};
