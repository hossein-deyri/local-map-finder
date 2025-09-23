import { palette } from "../../theme/palette";
import type { MuiStyles } from "../../ts/types/muiStyles";

const geoMapStyles: MuiStyles = () => ({
  main: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
    "&.MuiContainer-root": {
      maxWidth: 1,
      padding:0,
    },
  },
  container: {
    position: "relative",
    width: "100%",
    height: "100%",
  },
  loading: {
    width: "22rem",
    height: "10rem",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexWrap: "wrap",
    position: "absolute",
    left: "50%",
    top: "50%",
    padding: "0.5rem",
    borderRadius: "0.8rem",
    transform: "translate(-50%, -50%)",
    zIndex: "1000",
    background: (theme) => theme.palette.background.default,
  },
  loadingTitle: {
    width: 1,
    textAlign: "center",
    fontSize: "1.2rem",
    color: palette?.grey?.[400],
    fontWeight:"bold"
  },
  error: {
    "& .MuiAlert-message": {
      padding: "0.5rem",
      fontSize: "1rem",
    },
  },

});

export default geoMapStyles;