const pool = require("../config/database");
const { sendRFPEmail } = require("../services/emailService");
const {
  parseVendorProposal,
  compareProposalsAndRecommend,
} = require("../services/aiService");

// Send RFP to selected vendors
exports.sendRFP = async (req, res) => {
  try {
    const { rfpId, vendorIds } = req.body;

    if (!rfpId || !vendorIds || vendorIds.length === 0) {
      return res
        .status(400)
        .json({ error: "RFP ID and vendor IDs are required" });
    }

    // Get RFP details
    const [rfps] = await pool.query("SELECT * FROM rfps WHERE id = ?", [rfpId]);
    if (rfps.length === 0) {
      return res.status(404).json({ error: "RFP not found" });
    }

    const rfp = {
      ...rfps[0],
      requirements:
        typeof rfps[0].requirements === "string"
          ? JSON.parse(rfps[0].requirements)
          : rfps[0].requirements,
    };

    // Get vendors
    const [vendors] = await pool.query(
      `SELECT * FROM vendors WHERE id IN (${vendorIds
        .map(() => "?")
        .join(",")})`,
      vendorIds
    );

    if (vendors.length === 0) {
      return res.status(404).json({ error: "No vendors found" });
    }

    // Send emails to all vendors
    const emailResults = [];
    for (const vendor of vendors) {
      try {
        await sendRFPEmail(vendor.email, vendor.name, rfp);

        // Record in rfp_vendors table
        await pool.query(
          "INSERT INTO rfp_vendors (rfp_id, vendor_id) VALUES (?, ?) ON DUPLICATE KEY UPDATE sent_at = CURRENT_TIMESTAMP",
          [rfpId, vendor.id]
        );

        emailResults.push({
          vendorId: vendor.id,
          status: "sent",
          email: vendor.email,
        });
      } catch (error) {
        emailResults.push({
          vendorId: vendor.id,
          status: "failed",
          error: error.message,
        });
      }
    }

    // Update RFP status to 'sent'
    await pool.query("UPDATE rfps SET status = ? WHERE id = ?", [
      "sent",
      rfpId,
    ]);

    res.json({
      message: "RFP sent to vendors",
      results: emailResults,
    });
  } catch (error) {
    console.error("Send RFP error:", error);
    res.status(500).json({ error: error.message });
  }
};

// Manually create/submit a proposal (for testing)
exports.createProposal = async (req, res) => {
  try {
    const { rfpId, vendorId, content } = req.body;

    if (!rfpId || !vendorId || !content) {
      return res
        .status(400)
        .json({ error: "RFP ID, vendor ID, and content are required" });
    }

    // Parse proposal content using AI
    const parsedData = await parseVendorProposal(content);

    // Insert proposal
    const [result] = await pool.query(
      `INSERT INTO proposals (rfp_id, vendor_id, content, parsed_data, total_price, delivery_time, warranty, payment_terms) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        rfpId,
        vendorId,
        content,
        JSON.stringify(parsedData),
        parsedData.totalPrice,
        parsedData.deliveryTime,
        parsedData.warranty,
        parsedData.paymentTerms,
      ]
    );

    res.status(201).json({
      message: "Proposal created successfully",
      proposal: {
        id: result.insertId,
        rfpId,
        vendorId,
        parsedData,
      },
    });
  } catch (error) {
    console.error("Create proposal error:", error);
    res.status(500).json({ error: error.message });
  }
};

// Get all proposals for an RFP
exports.getProposalsByRFP = async (req, res) => {
  try {
    const { rfpId } = req.params;

    const [proposals] = await pool.query(
      `SELECT p.*, v.name as vendor_name, v.email as vendor_email, v.company 
       FROM proposals p
       JOIN vendors v ON p.vendor_id = v.id
       WHERE p.rfp_id = ?
       ORDER BY p.received_at DESC`,
      [rfpId]
    );

    const parsedProposals = proposals.map((p) => ({
      ...p,
      parsed_data:
        typeof p.parsed_data === "string"
          ? JSON.parse(p.parsed_data)
          : p.parsed_data,
    }));

    res.json({ proposals: parsedProposals });
  } catch (error) {
    console.error("Get proposals error:", error);
    res.status(500).json({ error: error.message });
  }
};

// Compare proposals and get AI recommendation
exports.compareProposals = async (req, res) => {
  try {
    const { rfpId } = req.params;

    // Get RFP details
    const [rfps] = await pool.query("SELECT * FROM rfps WHERE id = ?", [rfpId]);
    if (rfps.length === 0) {
      return res.status(404).json({ error: "RFP not found" });
    }

    const rfp = {
      ...rfps[0],
      requirements:
        typeof rfps[0].requirements === "string"
          ? JSON.parse(rfps[0].requirements)
          : rfps[0].requirements,
    };

    // Get all proposals
    const [proposals] = await pool.query(
      `SELECT p.*, v.name as vendor_name, v.email as vendor_email 
       FROM proposals p
       JOIN vendors v ON p.vendor_id = v.id
       WHERE p.rfp_id = ?`,
      [rfpId]
    );

    if (proposals.length === 0) {
      return res.status(404).json({ error: "No proposals found for this RFP" });
    }

    const parsedProposals = proposals.map((p) => ({
      ...p,
      parsed_data:
        typeof p.parsed_data === "string"
          ? JSON.parse(p.parsed_data)
          : p.parsed_data,
    }));

    // Use AI to compare and recommend
    const comparison = await compareProposalsAndRecommend(rfp, parsedProposals);

    // Update AI scores in database
    for (const rec of comparison.recommendations) {
      const proposal = parsedProposals.find(
        (p) => p.vendor_id === rec.vendorId
      );
      if (proposal) {
        await pool.query(
          "UPDATE proposals SET ai_score = ?, ai_summary = ? WHERE id = ?",
          [rec.score, rec.summary, proposal.id]
        );
      }
    }

    res.json({
      rfp,
      proposals: parsedProposals,
      comparison,
    });
  } catch (error) {
    console.error("Compare proposals error:", error);
    res.status(500).json({ error: error.message });
  }
};

// Process incoming email (called by email listener)
exports.processIncomingEmail = async (emailData) => {
  try {
    console.log("Processing incoming email from:", emailData.from);

    // Find vendor by email
    const [vendors] = await pool.query(
      "SELECT * FROM vendors WHERE email = ?",
      [emailData.from]
    );

    if (vendors.length === 0) {
      console.log("Vendor not found for email:", emailData.from);
      return;
    }

    const vendor = vendors[0];

    // Find the most recent RFP sent to this vendor
    const [rfpVendors] = await pool.query(
      `SELECT rfp_id FROM rfp_vendors 
       WHERE vendor_id = ? 
       ORDER BY sent_at DESC 
       LIMIT 1`,
      [vendor.id]
    );

    if (rfpVendors.length === 0) {
      console.log("No RFP found for vendor:", vendor.name);
      return;
    }

    const rfpId = rfpVendors[0].rfp_id;

    // Parse proposal using AI
    const parsedData = await parseVendorProposal(emailData.text);

    // Insert proposal
    await pool.query(
      `INSERT INTO proposals (rfp_id, vendor_id, content, parsed_data, total_price, delivery_time, warranty, payment_terms) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        rfpId,
        vendor.id,
        emailData.text,
        JSON.stringify(parsedData),
        parsedData.totalPrice,
        parsedData.deliveryTime,
        parsedData.warranty,
        parsedData.paymentTerms,
      ]
    );

    console.log("✅ Proposal processed and saved for vendor:", vendor.name);
  } catch (error) {
    console.error("Process email error:", error);
  }
};
