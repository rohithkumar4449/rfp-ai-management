import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  Alert,
  CircularProgress,
  Card,
  CardContent,
  Divider,
} from "@mui/material";
import SendIcon from "@mui/icons-material/Send";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { createRFP } from "../services/api";

function CreateRFP() {
  const navigate = useNavigate();
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [createdRFP, setCreatedRFP] = useState(null);

  const handleSubmit = async () => {
    if (!input.trim()) {
      setError("Please describe what you need to procure");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess(false);

    try {
      const response = await createRFP(input);
      setCreatedRFP(response.data.rfp);
      setSuccess(true);
      setInput("");
    } catch (err) {
      setError(
        err.response?.data?.error || "Failed to create RFP. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleViewRFPs = () => {
    navigate("/rfps");
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Create New RFP
      </Typography>
      <Typography variant="body1" color="text.secondary" paragraph>
        Describe what you want to procure in natural language. Our AI will
        convert it into a structured RFP.
      </Typography>

      <Paper sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6" gutterBottom>
          Example Input:
        </Typography>
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ fontStyle: "italic", mb: 2 }}
        >
          "I need to procure laptops and monitors for our new office. Budget is
          $50,000 total. Need delivery within 30 days. We need 20 laptops with
          16GB RAM and 15 monitors 27-inch. Payment terms should be net 30, and
          we need at least 1 year warranty."
        </Typography>

        <TextField
          fullWidth
          multiline
          rows={6}
          label="Describe your procurement needs"
          placeholder="Tell us what you need to buy, budget, timeline, specifications, and any other requirements..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          variant="outlined"
          sx={{ mb: 2 }}
        />

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        {success && (
          <Alert severity="success" icon={<CheckCircleIcon />} sx={{ mb: 2 }}>
            RFP created successfully!
          </Alert>
        )}

        <Box sx={{ display: "flex", gap: 2 }}>
          <Button
            variant="contained"
            startIcon={
              loading ? (
                <CircularProgress size={20} color="inherit" />
              ) : (
                <SendIcon />
              )
            }
            onClick={handleSubmit}
            disabled={loading || !input.trim()}
            size="large"
          >
            {loading ? "Creating RFP..." : "Create RFP with AI"}
          </Button>

          {success && (
            <Button variant="outlined" onClick={handleViewRFPs}>
              View All RFPs
            </Button>
          )}
        </Box>
      </Paper>

      {createdRFP && (
        <Card sx={{ backgroundColor: "#f5f5f5" }}>
          <CardContent>
            <Typography variant="h6" gutterBottom color="primary">
              ✅ Generated RFP
            </Typography>
            <Divider sx={{ mb: 2 }} />

            <Box sx={{ mb: 2 }}>
              <Typography variant="subtitle2" fontWeight="bold">
                Title:
              </Typography>
              <Typography variant="body1">{createdRFP.title}</Typography>
            </Box>

            <Box sx={{ mb: 2 }}>
              <Typography variant="subtitle2" fontWeight="bold">
                Description:
              </Typography>
              <Typography variant="body1">{createdRFP.description}</Typography>
            </Box>

            <Box sx={{ mb: 2 }}>
              <Typography variant="subtitle2" fontWeight="bold">
                Requirements:
              </Typography>
              <pre
                style={{
                  backgroundColor: "white",
                  padding: "12px",
                  borderRadius: "4px",
                  overflow: "auto",
                }}
              >
                {JSON.stringify(createdRFP.requirements, null, 2)}
              </pre>
            </Box>

            <Box sx={{ mb: 2 }}>
              <Typography variant="subtitle2" fontWeight="bold">
                Budget:
              </Typography>
              <Typography variant="body1">
                ${createdRFP.budget?.toLocaleString()}
              </Typography>
            </Box>

            <Box sx={{ mb: 2 }}>
              <Typography variant="subtitle2" fontWeight="bold">
                Deadline:
              </Typography>
              <Typography variant="body1">{createdRFP.deadline}</Typography>
            </Box>

            <Box sx={{ mb: 2 }}>
              <Typography variant="subtitle2" fontWeight="bold">
                Status:
              </Typography>
              <Typography variant="body1" sx={{ textTransform: "capitalize" }}>
                {createdRFP.status}
              </Typography>
            </Box>
          </CardContent>
        </Card>
      )}
    </Box>
  );
}

export default CreateRFP;
