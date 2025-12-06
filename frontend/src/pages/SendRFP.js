import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Box,
  Paper,
  Typography,
  Button,
  Checkbox,
  FormControlLabel,
  Alert,
  CircularProgress,
  Card,
  CardContent,
  Divider,
} from "@mui/material";
import SendIcon from "@mui/icons-material/Send";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { getRFPById, getAllVendors, sendRFPToVendors } from "../services/api";

function SendRFP() {
  const { rfpId } = useParams();
  const navigate = useNavigate();
  const [rfp, setRfp] = useState(null);
  const [vendors, setVendors] = useState([]);
  const [selectedVendors, setSelectedVendors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    fetchData();
  }, [rfpId]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [rfpResponse, vendorsResponse] = await Promise.all([
        getRFPById(rfpId),
        getAllVendors(),
      ]);
      setRfp(rfpResponse.data.rfp);
      setVendors(vendorsResponse.data.vendors);
    } catch (err) {
      setError("Failed to load data");
    } finally {
      setLoading(false);
    }
  };

  const handleVendorToggle = (vendorId) => {
    setSelectedVendors((prev) =>
      prev.includes(vendorId)
        ? prev.filter((id) => id !== vendorId)
        : [...prev, vendorId]
    );
  };

  const handleSelectAll = () => {
    if (selectedVendors.length === vendors.length) {
      setSelectedVendors([]);
    } else {
      setSelectedVendors(vendors.map((v) => v.id));
    }
  };

  const handleSend = async () => {
    if (selectedVendors.length === 0) {
      setError("Please select at least one vendor");
      return;
    }

    setSending(true);
    setError("");

    try {
      const response = await sendRFPToVendors(rfpId, selectedVendors);
      setSuccess(
        `RFP sent successfully to ${selectedVendors.length} vendor(s)`
      );

      setTimeout(() => {
        navigate("/rfps");
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.error || "Failed to send RFP");
    } finally {
      setSending(false);
    }
  };

  if (loading) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="400px"
      >
        <CircularProgress />
      </Box>
    );
  }

  if (!rfp) {
    return <Alert severity="error">RFP not found</Alert>;
  }

  return (
    <Box>
      <Button
        startIcon={<ArrowBackIcon />}
        onClick={() => navigate("/rfps")}
        sx={{ mb: 2 }}
      >
        Back to RFPs
      </Button>

      <Typography variant="h4" gutterBottom>
        Send RFP to Vendors
      </Typography>

      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6" color="primary" gutterBottom>
            RFP Details
          </Typography>
          <Divider sx={{ mb: 2 }} />
          <Box sx={{ display: "grid", gap: 1 }}>
            <Typography>
              <strong>Title:</strong> {rfp.title}
            </Typography>
            <Typography>
              <strong>Description:</strong> {rfp.description}
            </Typography>
            <Typography>
              <strong>Budget:</strong> ${rfp.budget?.toLocaleString()}
            </Typography>
            <Typography>
              <strong>Deadline:</strong>{" "}
              {new Date(rfp.deadline).toLocaleDateString()}
            </Typography>
          </Box>
        </CardContent>
      </Card>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError("")}>
          {error}
        </Alert>
      )}

      {success && (
        <Alert severity="success" sx={{ mb: 2 }}>
          {success}
        </Alert>
      )}

      <Paper sx={{ p: 3 }}>
        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          mb={2}
        >
          <Typography variant="h6">
            Select Vendors ({selectedVendors.length} selected)
          </Typography>
          <Button size="small" onClick={handleSelectAll}>
            {selectedVendors.length === vendors.length
              ? "Deselect All"
              : "Select All"}
          </Button>
        </Box>

        {vendors.length === 0 ? (
          <Alert severity="warning">
            No vendors available. Please add vendors first.
          </Alert>
        ) : (
          <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
            {vendors.map((vendor) => (
              <Paper
                key={vendor.id}
                sx={{
                  p: 2,
                  border: selectedVendors.includes(vendor.id)
                    ? "2px solid #1976d2"
                    : "1px solid #e0e0e0",
                  cursor: "pointer",
                }}
                onClick={() => handleVendorToggle(vendor.id)}
              >
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={selectedVendors.includes(vendor.id)}
                      onChange={() => handleVendorToggle(vendor.id)}
                    />
                  }
                  label={
                    <Box>
                      <Typography variant="body1" fontWeight="bold">
                        {vendor.name}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {vendor.email} • {vendor.company || "No company"} •{" "}
                        {vendor.phone || "No phone"}
                      </Typography>
                    </Box>
                  }
                />
              </Paper>
            ))}
          </Box>
        )}

        <Box sx={{ mt: 3, display: "flex", gap: 2 }}>
          <Button
            variant="contained"
            startIcon={
              sending ? (
                <CircularProgress size={20} color="inherit" />
              ) : (
                <SendIcon />
              )
            }
            onClick={handleSend}
            disabled={sending || selectedVendors.length === 0}
            size="large"
          >
            {sending
              ? "Sending..."
              : `Send RFP to ${selectedVendors.length} Vendor(s)`}
          </Button>
          <Button variant="outlined" onClick={() => navigate("/rfps")}>
            Cancel
          </Button>
        </Box>
      </Paper>
    </Box>
  );
}

export default SendRFP;
