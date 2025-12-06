import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import {
  AppBar,
  Toolbar,
  Typography,
  Container,
  Box,
  Button,
  CssBaseline,
} from "@mui/material";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import DescriptionIcon from "@mui/icons-material/Description";
import PeopleIcon from "@mui/icons-material/People";
import CompareArrowsIcon from "@mui/icons-material/CompareArrows";

// Import pages
import CreateRFP from "./pages/CreateRFP";
import RFPList from "./pages/RFPList";
import VendorManagement from "./pages/VendorManagement";
import SendRFP from "./pages/SendRFP";
import ProposalComparison from "./pages/ProposalComparison";
import Home from "./pages/Home";

const theme = createTheme({
  palette: {
    primary: {
      main: "#1976d2",
    },
    secondary: {
      main: "#dc004e",
    },
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <AppBar position="static">
          <Toolbar>
            <DescriptionIcon sx={{ mr: 2 }} />
            <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
              AI-Powered RFP Management System
            </Typography>
            <Button color="inherit" component={Link} to="/">
              Home
            </Button>
            <Button color="inherit" component={Link} to="/rfps">
              RFPs
            </Button>
            <Button color="inherit" component={Link} to="/vendors">
              <PeopleIcon sx={{ mr: 1 }} />
              Vendors
            </Button>
          </Toolbar>
        </AppBar>

        <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/create-rfp" element={<CreateRFP />} />
            <Route path="/rfps" element={<RFPList />} />
            <Route path="/vendors" element={<VendorManagement />} />
            <Route path="/send-rfp/:rfpId" element={<SendRFP />} />
            <Route path="/compare/:rfpId" element={<ProposalComparison />} />
          </Routes>
        </Container>

        <Box
          component="footer"
          sx={{
            py: 3,
            px: 2,
            mt: "auto",
            backgroundColor: (theme) =>
              theme.palette.mode === "light"
                ? theme.palette.grey[200]
                : theme.palette.grey[800],
            textAlign: "center",
          }}
        >
          <Typography variant="body2" color="text.secondary">
            © 2025 AI-Powered RFP Management System
          </Typography>
        </Box>
      </Router>
    </ThemeProvider>
  );
}

export default App;
