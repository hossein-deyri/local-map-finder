import GeoMap from "./components/geoMap/GeoMap";
import { ThemeProvider } from "@mui/material";
import { theme } from "./theme/theme";

function App() {
  return (
    <>
      <ThemeProvider theme={theme}>
        <GeoMap />
      </ThemeProvider>
    </>
  );
}

export default App;
