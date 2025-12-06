const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const { createTables } = require("./config/schema");
const { startEmailListener } = require("./services/emailService");
const { processIncomingEmail } = require("./controllers/proposalController");

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
const rfpRoutes = require("./routes/rfpRoutes");
const vendorRoutes = require("./routes/vendorRoutes");
const proposalRoutes = require("./routes/proposalRoutes");

app.use("/api/rfps", rfpRoutes);
app.use("/api/vendors", vendorRoutes);
app.use("/api/proposals", proposalRoutes);

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "OK", message: "RFP Management System API is running" });
});

// Initialize database and start server
const startServer = async () => {
  try {
    // Create database tables
    await createTables();
    console.log("✅ Database tables initialized");

    // Start email listener for incoming proposals
    if (process.env.IMAP_USER && process.env.IMAP_PASSWORD) {
      startEmailListener((emailData) => {
        processIncomingEmail(emailData);
      });
    } else {
      console.log(
        "⚠️ Email listener not started (IMAP credentials not configured)"
      );
    }

    // Start server
    app.listen(PORT, () => {
      console.log(`🚀 Server is running on port ${PORT}`);
      console.log(`📍 API Health: http://localhost:${PORT}/api/health`);
    });
  } catch (error) {
    console.error("❌ Server startup failed:", error);
    process.exit(1);
  }
};

startServer();

module.exports = app;
