import React from "react";
import { Grid } from "@mui/material";

interface MainLayoutProps {
  children: React.ReactNode;
}

const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  return (
    <Grid container direction="column" sx={{ height: "100vh" }}>
      {children}
    </Grid>
  );
};

export default MainLayout;
