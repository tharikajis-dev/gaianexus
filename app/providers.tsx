"use client";

import { AppRouterCacheProvider } from "@mui/material-nextjs/v15-appRouter";
import {
  CssBaseline,
  ThemeProvider,
  createTheme,
  responsiveFontSizes,
} from "@mui/material";

let theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#1E5B43",
      dark: "#123828",
      light: "#4E8A72",
      contrastText: "#ffffff",
    },
    secondary: {
      main: "#8B5E3C",
      dark: "#6E4A2F",
      contrastText: "#ffffff",
    },
    background: {
      default: "#FAF5EE",
      paper: "#FFFFFF",
    },
    text: {
      primary: "#14231B",
      secondary: "#5F6257",
    },
    success: {
      main: "#2D8C5E",
    },
  },
  shape: {
    borderRadius: 16,
  },
  typography: {
    fontFamily: "var(--font-body-stack)", 
    h1: {
      fontFamily: "var(--font-display-stack)", 
      fontWeight: 600,
      letterSpacing: "-0.018em",
      lineHeight: 1.0,
    },
    h2: {
      fontFamily: "var(--font-display-stack)", 
      fontWeight: 600,
      letterSpacing: "-0.015em",
      lineHeight: 1.06,
    },
    h3: {
      fontFamily: "var(--font-display-stack)", 
      fontWeight: 600,
      letterSpacing: "-0.012em",
      lineHeight: 1.14,
    },
    h4: {
      fontFamily: "var(--font-display-stack)", 
      fontWeight: 600,
      letterSpacing: "-0.01em",
      lineHeight: 1.16,
    },
    h5: {
      fontFamily: "var(--font-display-stack)",
      fontWeight: 600,
      letterSpacing: "-0.01em",
      lineHeight: 1.18,
    },
    h6: {
      fontWeight: 700,
      letterSpacing: "-0.01em",
    },
    subtitle1: {
      fontWeight: 600,
      letterSpacing: "-0.01em",
    },
    button: {
      fontFamily: "var(--font-body-stack)",
      textTransform: "none",
      fontWeight: 700,
      letterSpacing: "0.005em",
    },
    overline: {
      fontFamily: "var(--font-body-stack)",
      fontWeight: 800,
      letterSpacing: "0.16em",
      fontSize: "0.72rem",
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 999,
          paddingInline: 22,
          minHeight: 44,
          fontSize: "0.9rem",
          boxShadow: "none",
          "&:hover": {
            boxShadow: "none",
          },
        },
        sizeLarge: {
          paddingInline: 28,
          minHeight: 52,
          fontSize: "0.95rem",
        },
        containedPrimary: {
          background: "linear-gradient(135deg, #123828 0%, #1E5B43 55%, #8B5E3C 130%)",
          "&:hover": {
            background: "linear-gradient(135deg, #081C14 0%, #123828 60%, #6E4A2F 130%)",
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: "0 4px 20px rgba(20, 35, 27, 0.06)",
          border: "1px solid rgba(20, 35, 27, 0.07)",
          backgroundImage: "none",
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          boxShadow: "0 4px 24px rgba(20, 35, 27, 0.06)",
          backgroundImage: "none",
        },
        elevation0: {
          boxShadow: "none",
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
          boxShadow: "none",
        },
      },
    },
    MuiTextField: {
      defaultProps: {
        variant: "outlined",
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          "& fieldset": {
            borderColor: "rgba(20, 35, 27, 0.15)",
          },
          "&:hover fieldset": {
            borderColor: "rgba(30, 91, 67, 0.40)",
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          fontWeight: 600,
          borderRadius: 8,
        },
      },
    },
    MuiAvatar: {
      styleOverrides: {
        root: {
          fontWeight: 800,
        },
      },
    },
    MuiAlert: {
      styleOverrides: {
        root: {
          borderRadius: 12,
        },
      },
    },
  },
});

theme = responsiveFontSizes(theme);

export default function Providers({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <AppRouterCacheProvider options={{ enableCssLayer: true }}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </AppRouterCacheProvider>
  );
}
