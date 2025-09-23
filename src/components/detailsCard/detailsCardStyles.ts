import type { MuiStyles } from "../../ts/types/muiStyles";

const detailsCardStyles: MuiStyles = () => ({
  card: {
    width: {
      xs: "16rem",
      sm: "22rem",
    },
    height: {
      xs: "40%",
      sm: "60%",
      md: "75%",
    },
    position: "absolute",
    bottom: {
      xs: "1rem",
      sm: "1rem",
    },
    left: {
      xs: "50%",
      sm: "1rem",
    },
    transform: {
      xs: "translate(-50%, 0%)",
      sm: "translate(0, 0)",
    },
    zIndex: 1000,
    background: (theme) => theme.palette.background.default,
    paddingX: "0.5rem",
  },
  cardHeader: {
    width: 1,
    height: "5rem",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    "& .storeImage": {
      width: "3rem",
      height: "3rem",
    },
  },
  cardHeaderRight: {
    display: "flex",
  },
  selectedLocationName: {
    color: (theme) => theme.palette.grey[400],
    paddingX: "0.5rem",
    fontWeight: "bold",
  },
  wrapperButton: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    direction: "ltr",
    "& .MuiButtonBase-root": {
      border: "none",
      margin: 0,
    },
    "& .MuiButtonGroup-root": {
      border: (theme) => `1px solid ${theme.palette.info.main}`,
      margin: 0,
    },
  },
  warningButton: {
    borderRight: "none",
  },
  phoneButton: {
    borderLeft: "none",
    borderRight: "none",
  },
  workSpaceButton: {
    borderLeft: "none",
  },
  headerCardMain: {
    display: "flex",
    justifyContent: "space-between",
  },
  title: {
    color: (theme) => theme.palette.grey[400],
    borderBottom: (theme) => `5px solid ${theme.palette.info.main}`,
    display: "flex",
    alignItems: "end",
    fontWeight: "bold",
  },
  storeProductButton: {
    background: (theme) => theme.palette.info.main,
    color:(theme) => theme.palette.text.primary,
    fontWeight:"bold"
  },
  productDescription: {
    color: (theme) => theme.palette.grey[400],
  },
});

export default detailsCardStyles;