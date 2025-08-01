import { Route, Routes } from "react-router-dom";
import routes from "./routes";

const Navigator = () => {
  return (
    <>
      <Routes>
        {routes.map((route) => (
          <Route key={route.name} path={route.path} element={route.element} />
        ))}
        <Route key="notFound" path="*" element={<div>Not found!</div>} />
      </Routes>
    </>
  );
};

export default Navigator;
