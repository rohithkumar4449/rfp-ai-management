import React from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Typography,
  Button,
  Paper,
  Grid,
  Card,
  CardContent,
  CardActions,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import ListIcon from "@mui/icons-material/List";
import PeopleIcon from "@mui/icons-material/People";
import CompareArrowsIcon from "@mui/icons-material/CompareArrows";

function Home() {
  const navigate = useNavigate();

  const features = [
    {
      title: "Create RFP",
      description:
        "Use natural language to create structured RFPs with AI assistance",
      icon: <AddIcon fontSize="large" />,
      action: () => navigate("/create-rfp"),
      color: "#1976d2",
    },
    {
      title: "View RFPs",
      description: "Browse and manage all your RFPs in one place",
      icon: <ListIcon fontSize="large" />,
      action: () => navigate("/rfps"),
      color: "#2e7d32",
    },
    {
      title: "Manage Vendors",
      description: "Add and organize your vendor database",
      icon: <PeopleIcon fontSize="large" />,
      action: () => navigate("/vendors"),
      color: "#ed6c02",
    },
    {
      title: "Compare Proposals",
      description:
        "AI-powered analysis and recommendations for vendor proposals",
      icon: <CompareArrowsIcon fontSize="large" />,
      action: () => navigate("/rfps"),
      color: "#9c27b0",
    },
  ];

  return (
    <Box>
      <Paper
        sx={{
          p: 4,
          mb: 4,
          background: "linear-gradient(45deg, #1976d2 30%, #21CBF3 90%)",
          color: "white",
        }}
      >
        <Typography variant="h3" component="h1" gutterBottom>
          Welcome to RFP Management System
        </Typography>
        <Typography variant="h6">
          Streamline your procurement process with AI-powered RFP creation,
          vendor management, and proposal comparison
        </Typography>
      </Paper>

      <Typography variant="h5" gutterBottom sx={{ mb: 3 }}>
        Key Features
      </Typography>

      <Grid container spacing={3}>
        {features.map((feature, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <Card
              sx={{
                height: "100%",
                display: "flex",
                flexDirection: "column",
                "&:hover": {
                  boxShadow: 6,
                  transform: "translateY(-4px)",
                  transition: "all 0.3s",
                },
              }}
            >
              <CardContent sx={{ flexGrow: 1, textAlign: "center" }}>
                <Box sx={{ color: feature.color, mb: 2 }}>{feature.icon}</Box>
                <Typography variant="h6" gutterBottom>
                  {feature.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {feature.description}
                </Typography>
              </CardContent>
              <CardActions sx={{ justifyContent: "center", pb: 2 }}>
                <Button
                  size="small"
                  variant="contained"
                  onClick={feature.action}
                  sx={{ backgroundColor: feature.color }}
                >
                  Get Started
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Paper sx={{ p: 3, mt: 4, backgroundColor: "#f5f5f5" }}>
        <Typography variant="h6" gutterBottom>
          How It Works
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} md={3}>
            <Typography variant="subtitle1" fontWeight="bold">
              1. Create RFP
            </Typography>
            <Typography variant="body2">
              Describe what you need in natural language. AI converts it to
              structured format.
            </Typography>
          </Grid>
          <Grid item xs={12} md={3}>
            <Typography variant="subtitle1" fontWeight="bold">
              2. Send to Vendors
            </Typography>
            <Typography variant="body2">
              Select vendors from your database and send RFPs via email
              automatically.
            </Typography>
          </Grid>
          <Grid item xs={12} md={3}>
            <Typography variant="subtitle1" fontWeight="bold">
              3. Receive Proposals
            </Typography>
            <Typography variant="body2">
              System automatically parses incoming vendor responses using AI.
            </Typography>
          </Grid>
          <Grid item xs={12} md={3}>
            <Typography variant="subtitle1" fontWeight="bold">
              4. Compare & Decide
            </Typography>
            <Typography variant="body2">
              AI analyzes proposals and recommends the best vendor based on
              multiple factors.
            </Typography>
          </Grid>
        </Grid>
      </Paper>
    </Box>
  );
}

export default Home;
