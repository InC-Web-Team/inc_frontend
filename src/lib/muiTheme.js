import { createTheme } from "@mui/material/styles";

// MUI counterpart of the colours in tailwind.config.js, for the admin and judge screens
export const muiTheme = createTheme({
  palette: {
    mode: "dark",
    primary: { main: "#5F9DF7" },
    secondary: { main: "#d4621c" },
    background: { default: "#000c12", paper: "#021720" },
    text: { primary: "#FFF7E9" },
  },
  typography: { fontFamily: '"Poppins", sans-serif', button: { textTransform: "none", fontWeight: 600 } },
  shape: { borderRadius: 0 },
});
