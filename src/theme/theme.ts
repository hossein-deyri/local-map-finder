"use client";

import { createTheme } from "@mui/material/styles";
import { palette } from "./palette";

export const theme = createTheme({
  direction: "rtl",
  shape: {
    borderRadius: 5,
  },
  palette: palette,
  breakpoints: {
    values: {
      xs: 0,
      sm: 576,
      md: 768,
      lg: 992,
      xl: 1200,
    },
  },
  components: {
    MuiButton: {
      defaultProps: {
        variant: "contained",
      },
       styleOverrides: {
        root: ({ theme }) => ({
          fontSize: "10px", 
          [theme.breakpoints.up('sm')]: {
            fontSize: "12px",
          },
          [theme.breakpoints.up('lg')]: {
            fontSize: "14px",
          },
        }),
      },
    },
    MuiTypography: {
      styleOverrides: {
        root: ({ theme }) => ({
          fontSize: "12px", 
          [theme.breakpoints.up('sm')]: {
            fontSize: "14px",
          },
          [theme.breakpoints.up('lg')]: {
            fontSize: "16px",
          },
        }),
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
        },
      },
    },
  },
});