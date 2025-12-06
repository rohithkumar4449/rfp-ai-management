const pool = require("../config/database");
const { generateStructuredRFP } = require("../services/aiService");

// Create RFP from natural language
exports.createRFP = async (req, res) => {
  try {
    const { naturalLanguageInput } = req.body;

    if (!naturalLanguageInput) {
      return res
        .status(400)
        .json({ error: "Natural language input is required" });
    }

    // Use AI to generate structured RFP
    const structuredRFP = await generateStructuredRFP(naturalLanguageInput);

    // Validate and fix deadline format
    let deadline = structuredRFP.deadline;
    if (
      !deadline ||
      deadline === "YYYY-MM-DD" ||
      !/^\d{4}-\d{2}-\d{2}$/.test(deadline)
    ) {
      // Default to 30 days from now
      const defaultDate = new Date();
      defaultDate.setDate(defaultDate.getDate() + 30);
      deadline = defaultDate.toISOString().split("T")[0];
      console.log("Using default deadline:", deadline);
    }

    // Insert into database
    const [result] = await pool.query(
      `INSERT INTO rfps (title, description, requirements, budget, deadline, status) 
       VALUES (?, ?, ?, ?, ?, 'draft')`,
      [
        structuredRFP.title,
        structuredRFP.description,
        JSON.stringify(structuredRFP.requirements),
        structuredRFP.budget,
        deadline,
      ]
    );

    const rfpId = result.insertId;

    res.status(201).json({
      message: "RFP created successfully",
      rfp: {
        id: rfpId,
        ...structuredRFP,
        status: "draft",
      },
    });
  } catch (error) {
    console.error("Create RFP error:", error);
    res.status(500).json({ error: error.message });
  }
};

// Get all RFPs
exports.getAllRFPs = async (req, res) => {
  try {
    const [rfps] = await pool.query(
      "SELECT * FROM rfps ORDER BY created_at DESC"
    );

    // Parse JSON requirements (handle both string and object)
    const parsedRFPs = rfps.map((rfp) => ({
      ...rfp,
      requirements:
        typeof rfp.requirements === "string"
          ? JSON.parse(rfp.requirements)
          : rfp.requirements,
    }));

    res.json({ rfps: parsedRFPs });
  } catch (error) {
    console.error("Get RFPs error:", error);
    res.status(500).json({ error: error.message });
  }
};

// Get single RFP by ID
exports.getRFPById = async (req, res) => {
  try {
    const { id } = req.params;

    const [rfps] = await pool.query("SELECT * FROM rfps WHERE id = ?", [id]);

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

    res.json({ rfp });
  } catch (error) {
    console.error("Get RFP error:", error);
    res.status(500).json({ error: error.message });
  }
};

// Delete RFP
exports.deleteRFP = async (req, res) => {
  try {
    const { id } = req.params;

    await pool.query("DELETE FROM rfps WHERE id = ?", [id]);

    res.json({ message: "RFP deleted successfully" });
  } catch (error) {
    console.error("Delete RFP error:", error);
    res.status(500).json({ error: error.message });
  }
};
