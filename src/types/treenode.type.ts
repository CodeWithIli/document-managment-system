export interface TreeNode {
  id: number;
  label?: string;
  color?: string;
  parentId: number | null;
  parents: any | null;
  nr: string | null;
  foldersCount: number;
  level: number;
  type: string;
  ocrText: string | null;
  description: string | null;
  beginningDate: string | null;
  endDate: string | null;
  limitDates: string;
  shortTitle: string;
  isDirectory: boolean;
  isPublic: boolean | null;
  foldersAmount: number | null;
  pagesAmount: number | null;
  declassificationDate: string | null;
  classificationLevel: string | null;
  firstName: string | null;
  fathersName: string | null;
  surname: string | null;
  nickname: string | null;
  name: string;
  physicalLocationId: number | null;
  location: string | null;
  path: string;
  pathForDigitalization: string;
  box: string | null;
  folderType: string | null;
  title: string;
  filename: string;
  items: TreeNode[];
  url?: string | null;
}

export interface PrimeNode {
  key: string;
  label: string;
  title: string;
  data: TreeNode;
  children: PrimeNode[];
}