import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Paper,
  Typography,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  IconButton,
  Alert,
  CircularProgress,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import SendIcon from "@mui/icons-material/Send";
import CompareArrowsIcon from "@mui/icons-material/CompareArrows";
import DeleteIcon from "@mui/icons-material/Delete";
import { getAllRFPs, deleteRFP } from "../services/api";

function RFPList() {
  const navigate = useNavigate();
  const [rfps, setRfps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchRFPs();
  }, []);

  const fetchRFPs = async () => {
    try {
      setLoading(true);
      const response = await getAllRFPs();
      setRfps(response.data.rfps);
      setError("");
    } catch (err) {
      setError("Failed to fetch RFPs");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this RFP?")) {
      try {
        await deleteRFP(id);
        fetchRFPs();
      } catch (err) {
        setError("Failed to delete RFP");
      }
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "draft":
        return "default";
      case "sent":
        return "primary";
      case "closed":
        return "success";
      default:
        return "default";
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

  return (
    <Box>
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        mb={3}
      >
        <Typography variant="h4">RFP Management</Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => navigate("/create-rfp")}
        >
          Create New RFP
        </Button>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      {rfps.length === 0 ? (
        <Paper sx={{ p: 4, textAlign: "center" }}>
          <Typography variant="h6" color="text.secondary" gutterBottom>
            No RFPs found
          </Typography>
          <Typography variant="body2" color="text.secondary" paragraph>
            Create your first RFP to get started
          </Typography>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => navigate("/create-rfp")}
          >
            Create RFP
          </Button>
        </Paper>
      ) : (
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>
                  <strong>ID</strong>
                </TableCell>
                <TableCell>
                  <strong>Title</strong>
                </TableCell>
                <TableCell>
                  <strong>Budget</strong>
                </TableCell>
                <TableCell>
                  <strong>Deadline</strong>
                </TableCell>
                <TableCell>
                  <strong>Status</strong>
                </TableCell>
                <TableCell>
                  <strong>Created</strong>
                </TableCell>
                <TableCell align="center">
                  <strong>Actions</strong>
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {rfps.map((rfp) => (
                <TableRow key={rfp.id} hover>
                  <TableCell>{rfp.id}</TableCell>
                  <TableCell>
                    <Typography variant="body2" fontWeight="bold">
                      {rfp.title}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {rfp.description.substring(0, 60)}...
                    </Typography>
                  </TableCell>
                  <TableCell>${rfp.budget?.toLocaleString()}</TableCell>
                  <TableCell>
                    {new Date(rfp.deadline).toLocaleDateString()}
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={rfp.status}
                      color={getStatusColor(rfp.status)}
                      size="small"
                      sx={{ textTransform: "capitalize" }}
                    />
                  </TableCell>
                  <TableCell>
                    {new Date(rfp.created_at).toLocaleDateString()}
                  </TableCell>
                  <TableCell align="center">
                    <IconButton
                      color="primary"
                      size="small"
                      title="Send to Vendors"
                      onClick={() => navigate(`/send-rfp/${rfp.id}`)}
                    >
                      <SendIcon />
                    </IconButton>
                    <IconButton
                      color="secondary"
                      size="small"
                      title="Compare Proposals"
                      onClick={() => navigate(`/compare/${rfp.id}`)}
                    >
                      <CompareArrowsIcon />
                    </IconButton>
                    <IconButton
                      color="error"
                      size="small"
                      title="Delete"
                      onClick={() => handleDelete(rfp.id)}
                    >
                      <DeleteIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Box>
  );
}

export default RFPList;
