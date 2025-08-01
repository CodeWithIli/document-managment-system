import { TreeNode } from "../types/treenode.type";
import { mappedColors } from "./levelMapping";
import { TreeNode as PrimeTreeNode } from "primereact/treenode";

const findFolderPath = (
  nodes: any,
  id: string,
  path: PrimeTreeNode[] = []
): PrimeTreeNode[] | null => {
  for (const node of nodes) {
    if (node.key === id) {
      return [...path, node];
    }
    const childNodes = node.children || node.items;
    if (childNodes) {
      const foundFolderPath = findFolderPath(childNodes, id, [
        ...path,
        node,
      ]);
      if (foundFolderPath) {
        return foundFolderPath;
      }
    }
  }
  return null;
};

const findFolderById = (
  nodes: PrimeTreeNode[],
  id: number
): PrimeTreeNode | null => {
  for (const node of nodes) {
    if (node.key === id) {
      return node;
    }
    if (node.children) {
      const foundFolder = findFolderById(node.children, id);
      if (foundFolder) {
        return foundFolder;
      }
    }
  }
  return null;
};

const addChildrenProperty = (nodes: TreeNode[]): TreeNode[] => {
  return nodes.map((node) => {
    const { ...rest } = node;
    return {
      ...rest,
      children: node.items ? addChildrenProperty(node.items) : [],
    };
  });
};

const getFolderColor = (type: unknown, isDirectory?: boolean): string => {
  if (isDirectory === false) return "#000000";
  return (
    mappedColors[String(type).toLowerCase() === "vit" ? "year" : String(type).toLowerCase()] ||
    "#777777"
  );
};

const updateNodeChildren = (
  nodes: PrimeTreeNode[],
  targetId: string,
  newChildren: PrimeTreeNode[]
): PrimeTreeNode[] => {
  return nodes.map((node) => {
    if (node.key === targetId) {
      return {
        ...node,
        children: newChildren,
        data: {
          ...node.data,
          items: newChildren.map((child) => child.data),
        },
      };
    } else if (node.children && node.children.length > 0) {
      return {
        ...node,
        children: updateNodeChildren(node.children, targetId, newChildren),
      };
    }
    return node;
  });
};

const findParentNode = (
  nodes: PrimeTreeNode[],
  targetKey: string
): PrimeTreeNode | null => {
  for (const node of nodes) {
    if (node.children?.some((child) => child.key === targetKey)) {
      return node; // found parent
    }
    if (node.children) {
      const result = findParentNode(node.children, targetKey);
      if (result) return result;
    }
  }
  return null;
};

const convertToPrimeTreeNodes = (nodes: TreeNode[]): PrimeTreeNode[] => {
  return nodes.map((node) => ({
    key: node.id.toString(),
    label: node.name,
    title: node.title,
    data: {
      id: node.id,
      parentId: node.parentId,
      level: node.level,
      title: node.title,
      type: node.type,
      beginningDate: node.beginningDate,
      box: node.box,
      classificationLevel: node.classificationLevel,
      declassificationDate: node.declassificationDate,
      description: node.description,
      endDate: node.endDate,
      fathersName: node.fathersName,
      filename: node.filename,
      firstName: node.firstName,
      folderType: node.folderType,
      foldersAmount: node.foldersAmount,
      foldersCount: node.foldersCount,
      isDirectory: node.isDirectory,
      isPublic: node.isPublic,
      items: node.items,
      limitDates: node.limitDates,
      location: node.location,
      name: node.name,
      nickname: node.nickname,
      nr: node.nr,
      ocrText: node.ocrText,
      pagesAmount: node.pagesAmount,
      parents: node.parents,
      path: node.path,
      pathForDigitalization: node.pathForDigitalization,
      physicalLocationId: node.physicalLocationId,
      shortTitle: node.shortTitle,
      surname: node.surname,
    },
    children: node.items ? convertToPrimeTreeNodes(node.items) : [],
    leaf: !node.items || node.items.length === 0,
  }));
};

export {
  findFolderPath,
  findFolderById,
  addChildrenProperty,
  getFolderColor,
  convertToPrimeTreeNodes,
  updateNodeChildren,
  findParentNode,
};
