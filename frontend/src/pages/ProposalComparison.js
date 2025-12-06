import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Box,
  Paper,
  Typography,
  Button,
  Alert,
  CircularProgress,
  Card,
  CardContent,
  Divider,
  Chip,
  Grid,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import StarIcon from "@mui/icons-material/Star";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { compareProposals } from "../services/api";

function ProposalComparison() {
  const { rfpId } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchComparison();
  }, [rfpId]);

  const fetchComparison = async () => {
    try {
      setLoading(true);
      const response = await compareProposals(rfpId);
      setData(response.data);
    } catch (err) {
      setError(err.response?.data?.error || "Failed to load comparison");
    } finally {
      setLoading(false);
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

  if (error) {
    return (
      <Box>
        <Alert severity="error">{error}</Alert>
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate("/rfps")}
          sx={{ mt: 2 }}
        >
          Back to RFPs
        </Button>
      </Box>
    );
  }

  if (!data || data.proposals.length === 0) {
    return (
      <Box>
        <Alert severity="info">
          No proposals received yet for this RFP. Please wait for vendors to
          respond.
        </Alert>
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate("/rfps")}
          sx={{ mt: 2 }}
        >
          Back to RFPs
        </Button>
      </Box>
    );
  }

  const { rfp, proposals, comparison } = data;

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
        Proposal Comparison
      </Typography>

      {/* RFP Details */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6" color="primary" gutterBottom>
            RFP Details
          </Typography>
          <Divider sx={{ mb: 2 }} />
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <Typography>
                <strong>Title:</strong> {rfp.title}
              </Typography>
              <Typography>
                <strong>Budget:</strong> ${rfp.budget?.toLocaleString()}
              </Typography>
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography>
                <strong>Deadline:</strong>{" "}
                {new Date(rfp.deadline).toLocaleDateString()}
              </Typography>
              <Typography>
                <strong>Proposals Received:</strong> {proposals.length}
              </Typography>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* AI Recommendation */}
      {comparison && comparison.bestVendor && (
        <Card
          sx={{
            mb: 3,
            backgroundColor: "#e3f2fd",
            border: "2px solid #1976d2",
          }}
        >
          <CardContent>
            <Box display="flex" alignItems="center" gap={1} mb={2}>
              <StarIcon color="primary" />
              <Typography variant="h6" color="primary">
                AI Recommendation
              </Typography>
            </Box>
            <Divider sx={{ mb: 2 }} />
            <Typography variant="h5" gutterBottom>
              <CheckCircleIcon
                sx={{ verticalAlign: "middle", mr: 1 }}
                color="success"
              />
              {comparison.bestVendor.vendorName}
            </Typography>
            <Typography variant="body1" paragraph>
              <strong>Reason:</strong> {comparison.bestVendor.reason}
            </Typography>
            {comparison.overallAnalysis && (
              <Typography variant="body2" color="text.secondary">
                <strong>Overall Analysis:</strong> {comparison.overallAnalysis}
              </Typography>
            )}
          </CardContent>
        </Card>
      )}

      {/* Proposals Table */}
      <Paper sx={{ mb: 3 }}>
        <Typography variant="h6" sx={{ p: 2 }}>
          All Proposals
        </Typography>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>
                  <strong>Vendor</strong>
                </TableCell>
                <TableCell>
                  <strong>Total Price</strong>
                </TableCell>
                <TableCell>
                  <strong>Delivery Time</strong>
                </TableCell>
                <TableCell>
                  <strong>Warranty</strong>
                </TableCell>
                <TableCell>
                  <strong>Payment Terms</strong>
                </TableCell>
                <TableCell align="center">
                  <strong>AI Score</strong>
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {proposals.map((proposal) => (
                <TableRow
                  key={proposal.id}
                  sx={{
                    backgroundColor:
                      comparison?.bestVendor?.vendorId === proposal.vendor_id
                        ? "#e3f2fd"
                        : "inherit",
                  }}
                >
                  <TableCell>
                    <Typography variant="body2" fontWeight="bold">
                      {proposal.vendor_name}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {proposal.vendor_email}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    ${proposal.total_price?.toLocaleString() || "N/A"}
                  </TableCell>
                  <TableCell>{proposal.delivery_time || "N/A"}</TableCell>
                  <TableCell>{proposal.warranty || "N/A"}</TableCell>
                  <TableCell>{proposal.payment_terms || "N/A"}</TableCell>
                  <TableCell align="center">
                    {proposal.ai_score ? (
                      <Chip
                        label={`${proposal.ai_score}/100`}
                        color={
                          proposal.ai_score >= 80
                            ? "success"
                            : proposal.ai_score >= 60
                            ? "primary"
                            : "default"
                        }
                        size="small"
                      />
                    ) : (
                      "N/A"
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      {/* Detailed AI Evaluation */}
      {comparison && comparison.recommendations && (
        <Box>
          <Typography variant="h6" gutterBottom>
            Detailed AI Evaluation
          </Typography>
          <Grid container spacing={2}>
            {comparison.recommendations.map((rec, index) => (
              <Grid item xs={12} md={6} key={index}>
                <Card
                  sx={{
                    border:
                      comparison.bestVendor?.vendorId === rec.vendorId
                        ? "2px solid #1976d2"
                        : "1px solid #e0e0e0",
                  }}
                >
                  <CardContent>
                    <Box
                      display="flex"
                      justifyContent="space-between"
                      alignItems="center"
                      mb={2}
                    >
                      <Typography variant="h6">{rec.vendorName}</Typography>
                      <Chip
                        label={`Score: ${rec.score}/100`}
                        color={
                          rec.score >= 80
                            ? "success"
                            : rec.score >= 60
                            ? "primary"
                            : "default"
                        }
                      />
                    </Box>
                    <Divider sx={{ mb: 2 }} />

                    <Typography variant="body2" paragraph>
                      {rec.summary}
                    </Typography>

                    {rec.strengths && rec.strengths.length > 0 && (
                      <Box mb={2}>
                        <Typography
                          variant="subtitle2"
                          color="success.main"
                          gutterBottom
                        >
                          ✓ Strengths:
                        </Typography>
                        <ul style={{ margin: 0, paddingLeft: "20px" }}>
                          {rec.strengths.map((strength, i) => (
                            <li key={i}>
                              <Typography variant="body2">
                                {strength}
                              </Typography>
                            </li>
                          ))}
                        </ul>
                      </Box>
                    )}

                    {rec.weaknesses && rec.weaknesses.length > 0 && (
                      <Box>
                        <Typography
                          variant="subtitle2"
                          color="error.main"
                          gutterBottom
                        >
                          ✗ Weaknesses:
                        </Typography>
                        <ul style={{ margin: 0, paddingLeft: "20px" }}>
                          {rec.weaknesses.map((weakness, i) => (
                            <li key={i}>
                              <Typography variant="body2">
                                {weakness}
                              </Typography>
                            </li>
                          ))}
                        </ul>
                      </Box>
                    )}
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>
      )}
    </Box>
  );
}

export default ProposalComparison;
