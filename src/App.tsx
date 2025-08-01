import "primereact/resources/themes/lara-light-indigo/theme.css"; // theme
import "primereact/resources/primereact.min.css"; // core css
import "primeicons/primeicons.css"; // icons
import "primeflex/primeflex.css"; // PrimeFlex CSS
import { BrowserRouter } from "react-router-dom";
import Navigator from "./router/navigator";
import { GeneralProvider } from "./contexts/GeneralContext";

function App() {
  return (
    <GeneralProvider>
      {/* change to /dms when working with built version / nginx */}
      <BrowserRouter basename="/">
        <Navigator />
      </BrowserRouter>
    </GeneralProvider>
  );
}

export default App;
