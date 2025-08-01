import React from "react";
import FileForm from "../modules/FileForm/FileForm";
import FundForm from "../modules/FondForm/FundForm";
import YearForm from "../modules/YearForm/YearForm";
import StructureForm from "../modules/StructureForm/StructureForm";
import FolderForm from "../modules/FolderForm/FolderForm";

interface LevelForms {
  handleCloseFormModal: () => void;
  handleCancel: () => void;
  onClassificationChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onSubmit: (formData: any) => void;
}

export const levelForms: {
  key: number;
  title: string;
  type: string;
  component: React.FC<LevelForms>;
}[] = [
  {
    key: 0,
    title: "Fond",
    type: "fond",
    component: FundForm,
  },
  {
    key: 1,
    title: "Year",
    type: "year",
    component: YearForm,
  },
  {
    key: 2,
    title: "Structure",
    type: "structure",
    component: StructureForm,
  },
  // {
  //   key: 3,
  //   title: "Kutia",
  //   component: BoxForm,
  // },
  {
    key: 4,
    title: "Dosar",
    type: "dosar",
    component: FolderForm,
  },
  {
    key: 5,
    title: "Folder",
    type: "dosje",
    component: FileForm,
  },
];
