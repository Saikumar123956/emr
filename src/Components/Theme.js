// theme.js
import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    text: {
      primary: "#333333",
      secondary: "#c21f3aff",
    },
    background: {
      Box: "#073678",
    },

  },

  typography: {
    fontFamily: `"Roboto", "Arial", sans-serif`,
    body2: {
      fontSize: "12.8px",
      color: "#101828",
      fontWeight: "400",
    },
    captions: {
      fontSize: "12px",
      color: "#4A5565",
      fontFamily: "Arial, Helvetica, sans-serif",
    },
  },

  components: {
    MuiChip: {
      variants: [
        {
          props: { variant: "bloodType" },
          style: {
            backgroundColor: "#FB2C36",
            color: "white",
            fontWeight: "bold",
              fontSize: "12px",
          },
        },
        {
          props: { variant: "conditionChip" },
          style: {
            backgroundColor: "#0D3BFF",
            color: "white",
            fontWeight: "bold",
              fontSize: "12px",
          },
        },
      ],
    },
    MuiBox: {
      variants: [
        {
          props: { variant: "warningBox" },
          style: {
            border: "2px solid #C4CA00",
            backgroundColor: "#FEFFEF",
            borderRadius: "8px",
            padding: "16px",
          },
        },
        {
          props: { variant: "datesBox" },
          style: {
            border: "2px solid #E5E7EB",
            borderRadius: "5px",
            padding: "16px",
            fontSize:"12.8px"
          },
        },
        {
          props: { variant: "infoBox" },
          style: {
            border: "1px solid #E5E7EB",
            borderRadius: "5px",
            padding: "16px",
          },
        },
      ],
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: "8px",
        },
      },
    },
  },
});

export default theme;
